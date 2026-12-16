(() => {
	'use strict';
	const { generate, correction, mode } = window.HIBEssentialsQR;
	const exportable = new WeakMap();
	const loading = new WeakMap();
	const isMail = text => /^[^\s<>@,;?&#]+@[^\s<>@,;?&#]+\.[^\s<>@,;?&#]+$/u.test(text);
	const phone = value => {
		const digits = value.replace(/[(). -]/g, '');
		return /^\+?\d{3,15}$/.test(digits) ? digits : '';
	};
	const escapeText = text => text.replace(/([\\;,])/g, '\\$1').replace(/\r\n?|\n/g, '\\n');
	const escapeWifi = text => text.replace(/([\\;,:"])/g, '\\$1');
	const single = text => !/[\u0000-\u001f]/.test(text);
	const moment = date => date.replace(/[-:]/g, '') + '00';
	const fold = line => {
		const encoder = new TextEncoder();
		let bytes = 0, out = '';
		for (const letter of line) {
			const n = encoder.encode(letter).length;
			if (bytes + n > 75) { out += '\r\n '; bytes = 1; }
			out += letter;
			bytes += n;
		}
		return out;
	};

	function payload(s) {
		const raw = s.value || '';
		const value = raw.trim();
		const note = s.note || '';
		if (s.mode === 'current') return s.current;
		if (!value || (s.mode !== 'text' && !single(value))) return '';
		switch (s.mode) {
			case 'text': return raw;
			case 'url': {
				try {
					const url = new URL(value);
					return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : '';
				} catch { return ''; }
			}
			case 'email':
				return isMail(value) && single(note) ? 'mailto:' + value + (note ? '?subject=' + encodeURIComponent(note) : '') : '';
			case 'tel': return phone(value) ? 'tel:' + phone(value) : '';
			case 'sms': return phone(value) ? 'SMSTO:' + phone(value) + ':' + note : '';
			case 'wifi': {
				const security = s.security || 'WPA';
				const pass = s.password || '';
				if (!['WPA','WEP','nopass'].includes(security) || (security !== 'nopass' && !pass) || !single(raw + pass)) return '';
				return 'WIFI:T:' + security + ';S:' + escapeWifi(raw) + ';' + (security === 'nopass' ? '' : 'P:' + escapeWifi(pass) + ';') + ';';
			}
			case 'vcard': {
				const tel = s.contact_phone || '', email = s.contact_email || '';
				if ((tel && !phone(tel)) || (email && !isMail(email))) return '';
				return [
					'BEGIN:VCARD', 'VERSION:3.0', 'N:' + escapeText(value) + ';;;;', 'FN:' + escapeText(value),
					note && 'ORG:' + escapeText(note), tel && 'TEL;TYPE=CELL:' + phone(tel),
					email && 'EMAIL:' + email, 'END:VCARD'
				].filter(Boolean).map(fold).join('\r\n');
			}
			case 'geo': {
				const pair = /^([+-]?\d+(?:\.\d+)?)\s*,\s*([+-]?\d+(?:\.\d+)?)$/.exec(value);
				return pair && Math.abs(+pair[1]) <= 90 && Math.abs(+pair[2]) <= 180 ? 'geo:' + (+pair[1]) + ',' + (+pair[2]) : '';
			}
			case 'event': {
				const valid = v => /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(v);
				if (!valid(s.starts) || !valid(s.ends) || s.ends <= s.starts) return '';
				const start = moment(s.starts);
				let id = 0;
				for (const c of value + note) id = (Math.imul(id,31) + c.codePointAt(0)) >>> 0;
				return [
					'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//HIB Tools//HIB QR Code//EN','BEGIN:VEVENT',
					'UID:' + start + '-' + id + '@hib-qr.local',
					'DTSTAMP:' + new Date().toISOString().replace(/[-:]|\.\d+/g, ''),
					'DTSTART:' + start, 'DTEND:' + moment(s.ends), 'SUMMARY:' + escapeText(value),
					note && 'LOCATION:' + escapeText(note),'END:VEVENT','END:VCALENDAR'
				].filter(Boolean).map(fold).join('\r\n');
			}
			default: return '';
		}
	}

	function color(value, fallback) {
		if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) return fallback;
		return value.length === 4 ? '#' + [...value.slice(1)].map(c => c+c).join('') : value;
	}
	function luminance(hex) {
		return [1,3,5].reduce((sum, index, channel) => {
			const c = parseInt(hex.slice(index,index+2),16) / 255;
			return sum + (c <= 0.04045 ? c/12.92 : ((c+0.055)/1.055)**2.4) * [0.2126,0.7152,0.0722][channel];
		}, 0);
	}

	// Flatten an existing local media thumbnail to a small raster. No remote URLs
	// or user-provided SVG markup are included in exported SVGs.
	async function emblem(url) {
		const local = new URL(url, location.href);
		if (local.origin !== location.origin || !/^https?:$/.test(local.protocol)) throw new Error();
		const image = new Image();
		image.src = local.href;
		await image.decode();
		const buffer = document.createElement('canvas');
		buffer.width = buffer.height = 256;
		const fit = 256 / Math.max(image.naturalWidth, image.naturalHeight);
		const w = image.naturalWidth * fit, h = image.naturalHeight * fit;
		buffer.getContext('2d').drawImage(image, (256-w)/2, (256-h)/2, w, h);
		return buffer.toDataURL('image/png');
	}

	function svgNode(name, attrs) {
		const node = document.createElementNS('http://www.w3.org/2000/svg', name);
		for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
		return node;
	}

	async function paint(root, s, labels, warnings = false) {
		const art = root.querySelector('.hib-qr-art');
		const status = root.querySelector('.hib-qr-status');
		if (!art || !status) return;
		const ticket = {};
		loading.set(root, ticket);
		exportable.delete(root);
		const clear = reason => {
			art.replaceChildren();
			status.textContent = reason;
		};
		let value;
		try { value = payload(s); } catch { value = ''; }
		if (!value) return clear(labels.invalid);
		// One explicit UTF-8 segment prevents mixed Latin-1 text being misread.
		if (new TextEncoder().encode(value).length > 2953) return clear(labels.capacity);
		const message = /[^\x00-\x7F]/.test(value) ? mode.multi(mode.eci(26), mode.utf8(value)) : value;
		const alerts = [];
		const fg = color(s.foreground,'#172d35'), bg = color(s.background,'#ffffff');
		if ((luminance(bg)+0.05)/(luminance(fg)+0.05) < 4.5) alerts.push(labels.contrast);
		const size = Math.min(2048, Math.max(128, Math.round(Number(s.size) || 320)));
		const margin = Math.min(24, Math.max(4, Math.round(Number(s.margin) || 4)));
		art.style.setProperty('--hib-qr-size', size + 'px');
		const level = correction[s.correction] ?? correction.M;
		let bitmap, logo;
		// Avoid masking central alignment patterns on denser versions.
		if (s.logo && s.logoUrl) {
			try {
				bitmap = generate(message, { minVersion: 3, maxVersion: 6, minCorrectionLevel: correction.H });
				logo = await emblem(s.logoUrl);
			} catch { bitmap = null; }
			if (loading.get(root) !== ticket) return;
		}
		if (s.logo) alerts.push(logo ? labels.logo : labels.skipped);
		if (!bitmap) {
			try { bitmap = generate(message, { minCorrectionLevel: level, maxCorrectionLevel: level }); }
			catch { return clear(labels.capacity); }
		}
		const full = bitmap.size + margin*2;
		if (size < full*4) alerts.push(labels.small);
		const svg = svgNode('svg', {
			width:size, height:size, viewBox:'0 0 '+full+' '+full, role:'img',
			'aria-label': s.caption || labels.alt, 'shape-rendering':'crispEdges'
		});
		svg.append(svgNode('rect',{width:full, height:full, fill:bg}));
		let path = '';
		for (let y=0; y<bitmap.size; y++) {
			for (let x=0; x<bitmap.size; x++) {
				if (!bitmap.get(x,y)) continue;
				const start = x;
				while (x+1 < bitmap.size && bitmap.get(x+1,y)) x++;
				const run = x+1-start;
				path += 'M'+(start+margin)+' '+(y+margin)+'h'+run+'v1h-'+run+'Z';
			}
		}
		svg.append(svgNode('path',{d:path, fill:fg}));
		if (logo) {
			const w = Math.floor((bitmap.size*0.19-1)/2)*2+1;
			const pos = (full-w)/2;
			svg.append(svgNode('rect',{x:pos,y:pos,width:w,height:w,fill:bg}));
			svg.append(svgNode('image',{x:pos+0.5,y:pos+0.5,width:w-1,height:w-1,href:logo}));
		}
		art.replaceChildren(svg);
		status.textContent = warnings ? alerts.join(' ') : '';
		exportable.set(root, {svg,size});
	}

	async function png({svg,size}) {
		const image = new Image();
		image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
		await image.decode();
		const canvas = document.createElement('canvas');
		canvas.width = canvas.height = size;
		canvas.getContext('2d').drawImage(image,0,0,size,size);
		return new Promise((resolve,reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error()),'image/png'));
	}

	function enableExports(root, labels) {
		const copy = root.querySelector('[data-qr-action=copy]');
		if (copy && navigator.clipboard?.write && window.ClipboardItem) copy.hidden = false;
		let previous = '';
		root.addEventListener('click', async event => {
			const action = event.target.closest('[data-qr-action]')?.dataset.qrAction;
			if (!action) return;
			const current = exportable.get(root);
			const report = msg => {
				previous = msg === previous ? msg + '\u00a0' : msg;
				root.querySelector('.hib-qr-status').textContent = previous;
			};
			if (!current) return report(labels.notReady);
			try {
				if (action === 'print') return window.print();
				if (action === 'copy') {
					await navigator.clipboard.write([new ClipboardItem({'image/png':png(current)})]);
					report(labels.copied);
					return;
				}
				const file = action === 'png' ? await png(current)
					: new Blob([new XMLSerializer().serializeToString(current.svg)],{type:'image/svg+xml'});
				const a = document.createElement('a');
				a.download = 'hib-qr-code.' + action;
				a.href = URL.createObjectURL(file);
				a.click();
				setTimeout(() => URL.revokeObjectURL(a.href),30000);
			} catch { report(labels.failed); }
		});
	}

	function init() {
		for (const root of document.querySelectorAll('.hib-qr-code[data-config]:not([data-qr-ready])')) {
			root.dataset.qrReady = '1';
			const labels = JSON.parse(root.dataset.labels);
			const settings = JSON.parse(root.dataset.config);
			const local = root.querySelector('.hib-qr-tools');
			if (local) enableExports(root, labels);
			paint(root,settings,labels,Boolean(local));
		}
	}
	window.HIBEssentialsQRView = {paint};
	document.addEventListener('hibe:preview',init);
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init);
	else init();
})();

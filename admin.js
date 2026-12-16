(() => {
	'use strict';
	const box = document.querySelector('.hib-qr-local');
	if (!box) return;
	const specs = JSON.parse(box.dataset.inputs);
	const panel = box.querySelector('.hib-qr-inputs');
	const controls = {};
	for (const [key, spec] of Object.entries(specs)) {
		const wrap = document.createElement('div');
		const label = document.createElement('label');
		const control = document.createElement(spec.options ? 'select' : spec.type === 'textarea' && key !== 'password' ? 'textarea' : 'input');
		control.id = 'hib-qr-local-' + key;
		control.dataset.qrKey = key;
		// Local fields have no names and are deliberately outside the submitted form.
		control.setAttribute('form', 'hib-qr-local-only');
		if (spec.options) {
			for (const [value,name] of Object.entries(spec.options)) control.add(new Option(name,value));
		} else if (control.tagName === 'INPUT') {
			control.type = key === 'password' ? 'password' : spec.type;
		} else control.rows = 2;
		control.autocomplete = key === 'password' ? 'new-password' : 'off';
		control.spellcheck = false;
		control.value = spec.default;
		label.htmlFor = control.id;
		label.textContent = spec.label;
		wrap.append(label, control);
		panel.append(wrap);
		controls[key] = control;
	}
	function refresh() {
		const root = document.querySelector('.hibe-preview .hib-qr-code');
		if (!root) return;
		const labels = JSON.parse(root.dataset.labels);
		const s = JSON.parse(root.dataset.config);
		const mode = controls.mode.value;
		for (const [key, input] of Object.entries(controls)) {
			const spec = specs[key];
			const visible = !spec.modes || (spec.modes[mode] && !(key === 'password' && controls.security.value === 'nopass'));
			input.parentNode.hidden = !visible;
			if (visible) {
				const required = ['password','starts','ends','value'].includes(key);
				input.required = required;
				input.labels[0].textContent = (spec.modes?.[mode] || spec.label) + (required ? ' · ' + labels.required : '');
				s[key] = input.value;
			}
		}
		window.HIBEssentialsQRView.paint(root, s, labels, true);
	}
	const clear = () => {
		for (const [key, input] of Object.entries(controls)) input.value = specs[key].default;
		refresh();
	};
	let timer;
	box.addEventListener('input', event => {
		clearTimeout(timer);
		if (event.target === controls.mode) {
			for (const [key, input] of Object.entries(controls)) if (key !== 'mode') input.value = specs[key].default;
			refresh();
		} else {
			if (controls.security.value === 'nopass') controls.password.value = '';
			timer = setTimeout(refresh,100);
		}
	});
	box.querySelector('[data-qr-clear]').addEventListener('click',clear);
	window.addEventListener('pagehide',clear);
	document.addEventListener('hibe:preview',refresh);
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',refresh);
	else refresh();
})();

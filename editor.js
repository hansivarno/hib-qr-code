(() => {
	'use strict';
	const cfg = window.hibeBlocks['hib-qr-code'];
	const { labels, home } = window.hibQRCodeEditor;
	const { createElement: el, useEffect, useRef } = wp.element;
	const { useBlockProps, InspectorControls, MediaUpload, MediaUploadCheck } = wp.blockEditor;
	const { PanelBody, SelectControl, TextControl, TextareaControl, Button, Notice } = wp.components;
	const { useSelect } = wp.data;
	function edit({attributes, setAttributes}) {
		const s = {...cfg.defaults, ...attributes};
		const root = useRef(null);
		const media = useSelect(select => s.logo ? select('core').getMedia(s.logo) : null,[s.logo]);
		const current = useSelect(select => select('core/editor')?.getPermalink?.() || home,[]);
		const options = Object.entries(cfg.fields).map(([key,f]) => {
			if (f.modes && !f.modes[s.mode]) return null;
			if (key === 'password' && s.security === 'nopass') return null;
			const label = f.modes?.[s.mode] || f.label;
			const props = {key,label,help:f.help,__nextHasNoMarginBottom:true,__next40pxDefaultSize:true,value:s[key],onChange:value => {
				const update = {};
				if (key === 'mode') {
					for (const [name, field] of Object.entries(cfg.fields)) {
						if (field.modes) update[name] = undefined;
					}
				}
				if (key === 'security' && value === 'nopass') update.password = undefined;
				update[key] = f.type === 'number' ? (value === '' ? undefined : Number(value)) : value;
				setAttributes(update);
			}};
			if (f.type === 'select') {
				return el(SelectControl,{...props,options:Object.entries(f.options).map(([value,label])=>({value,label}))});
			}
			if (key === 'logo') {
				return el('div',{key},el('strong',{},label),
					el(MediaUploadCheck,{},el(MediaUpload,{
						allowedTypes:['image/png','image/jpeg','image/webp'],value:s.logo,
						onSelect:image=>setAttributes({logo:image.id}),
						render:({open})=>el(Button,{variant:'secondary',onClick:open},cfg.choose)
					})),
					s.logo ? el(Button,{variant:'link',onClick:()=>setAttributes({logo:0})},cfg.remove) : null,
					el('p',{},f.help)
				);
			}
			return key !== 'password' && f.type === 'textarea'
				? el(TextareaControl, {...props, rows:3})
				: el(TextControl,{...props,type:key === 'password' ? 'password' : f.type,min:f.min,max:f.max,
					autoComplete:key === 'password' ? 'new-password' : 'off'});
		});
		useEffect(() => {
			if (root.current && window.HIBEssentialsQRView) {
				const logoUrl = media?.media_details?.sizes?.thumbnail?.source_url || media?.source_url;
				window.HIBEssentialsQRView.paint(root.current, {...s,current,logoUrl}, labels, true);
			}
		}, [attributes, media, current]);
		return el('div', useBlockProps(),
			el(InspectorControls,{},el(PanelBody,{title:cfg.title},
				el(Notice,{status:'warning', isDismissible:false},labels.private), ...options
			)),
			el('figure',{className:'hib-qr-code',ref:root},
				el('div',{className:'hib-qr-art'}),
				s.caption ? el('figcaption',{},s.caption) : null,
				el('div',{className:'hib-qr-status',role:'status'})
			),
			el('small',{},cfg.hint)
		);
	}
	wp.blocks.registerBlockType(cfg.name,{
		title:cfg.title,category:'widgets',apiVersion:3,icon:el('img',{src:cfg.icon,width:24,height:24,alt:''}),
		supports:{html:false},attributes:Object.fromEntries(Object.entries(cfg.fields).map(([k,f])=>[k,{type:['media','number'].includes(f.type) ? 'number' : 'string'}])),edit,save:()=>null
	});
})();

=== HIB QR Code ===
Contributors: hansivar
Tags: qr code, qr code generator, vcard, svg
Requires at least: 6.6
Tested up to: 7.2
Requires PHP: 8.1
Stable tag: 1.0.2
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Generate QR codes locally in your browser. Share a link, contact, or event in a block, or export a PNG or SVG for print.

== Description ==

Someone reading a poster should be able to open the program without typing a long address. Create a scannable code on your own device, then use it in a block or download it for print.

**Features**

* Create codes for web addresses, text, contact cards, Wi-Fi access, or calendar events.
* Choose colors and size, add a logo, and scan the preview before printing.
* Use a page’s own permalink or specify different content for each code.

**Ways to use it**

* Set Website URL to the program address and export an SVG for the entrance poster.
* Add a Current page block to a recipe so readers can open a printed copy on their phone.

**Getting started**

For a file, open HIB Tools → QR Code and go to Local generator. Choose a content type and complete the fields that appear. Check the preview and scan it on your phone. Download PNG for a document or SVG for scalable artwork. You can also print the code or copy the image in supported browsers. To display a code in a post, insert HIB QR Code and set its content in the block sidebar. Current page uses the published permalink. In the admin generator it uses your homepage.

**Shortcode example**

`[hib_qr_code mode="url" value="https://example.org/program/" caption="Open the program" size="320"]`

A QR image is readable by anyone who receives it. Use Local generator for private data and clear the fields after export. Block and shortcode content is stored with the post and can appear in revisions. Keep four clear squares around the code, use a dark foreground and try a shorter value if scanning fails. Logos force high correction and are left out of dense codes. Test a print at actual size.

[Read the HIB QR Code guide](https://www.hansivar.no/hib-qr-code.html#how)

**Privacy**

All features work locally without sharing. See External services for optional, private website sharing.

== External services ==

Website sharing is optional and off by default. Only an administrator who checks the consent box and selects Share once sends the website domain (no URL path), plugin identifier and a random removal key to HIB Tools at plugins.hansivar.no. This lets the developer privately see where this plugin is used. There is no background reporting. The service records the submission time and a hash of the key. It expires after 90 days. To remove it sooner, choose Withdraw and delete submission in this plugin before uninstalling. A withdrawal sends the same three fields to identify your own submission. Uninstalling alone does not contact the service.

[Service terms](https://www.hansivar.no/shop/terms/) · [Privacy policy](https://www.hansivar.no/shop/privacy/)

== Installation ==

1. Install HIB QR Code from Plugins > Add New Plugin or upload the plugin ZIP.
2. Activate it and open HIB Tools > QR Code in your dashboard.
3. Review the defaults in the live preview and save your changes. Add the HIB QR Code block or use the shortcode above to place it in a post or page.

== Frequently Asked Questions ==

= Are my codes sent to a QR service? =

No. The local generator creates the image in your browser. The appearance settings can be saved separately. Publishing a block makes its content available on that page.

= Can I share a guest network? =

Select Wi-Fi network in Local generator, enter the SSID and choose the security type. Enter the guest password if needed. Scan the result before displaying it, and treat the image as a printed copy of the password.

= How do calendar events handle time zones? =

Start and end use local calendar time on the scanning device. A 2 p.m. workshop appears at 2 p.m. in each local calendar. Include the venue and time zone in the event description when coordinating across regions.

= What happens if I deactivate or delete the plugin? =

Deactivation keeps your settings. To remove them on deletion, select Erase settings in Plugin preferences and save before deleting the plugin.

== Screenshots ==

1. A workshop page invites visitors to scan a QR code for the program.
2. The settings page previews a code generated locally from the selected content.
3. The QR Code block in the WordPress editor.
4. A QR code and its caption on a narrow phone screen.

== Changelog ==

= 1.0.2 =

* Add optional, private website sharing for site administrators. Sharing is off by default.
* Allow administrators to withdraw submissions or let them expire after 90 days.
* Use WordPress.org updates and keep the settings page focused on this plugin.

= 1.0.1 =

* Use literal translation strings and validate settings before preview and save.
* Improve handling of labels, form attributes, and save confirmations.
* Load component styles inside the block editor canvas.
* Preserve literal text in QR codes, including character references.

= 1.0.0 =

* First public release of HIB QR Code.
* Turn a link, message or contact into a QR code locally and download it for a poster or handout.
* Includes US English and Norwegian Bokmål.

== Upgrade Notice ==

= 1.0.2 =

This edition uses WordPress.org updates. Existing settings and content are preserved when you replace the previous HIB edition in place.

== Credits ==

Developed by Hans Ivar Bendiksen, HIB Tools. The settings panel uses Fraunces and Inter under the SIL Open Font License 1.1. Both license notices are included in the fonts folder.

== Source code ==

The PHP, JavaScript, and CSS are included in this plugin. No build step is required to use it.

The local generator includes [Lean QR 2.7.4 by David Evans](https://github.com/davidje13/lean-qr/tree/2.7.4) under the MIT license. The notice is in lean-qr.js. To rebuild the library from that tag, run `npm install` and `npx rollup --config rollup.config.mjs`. Set `NO_MINIFY=true` for readable output. Replace only the code between `const exports = {};` and `return Object.freeze(exports);` in lean-qr.js with build/index.js. Keep the wrapper and license.

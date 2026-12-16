[![HIB QR Code](.github/assets/banner-1544x500.png)](https://www.hansivar.no/hib-qr-code.html)

# HIB QR Code

Generate QR codes locally in your browser. Share a link, contact, or event in a block, or export a PNG or SVG for print.

[Download the plugin ZIP](https://github.com/hansivarno/hib-qr-code/releases/latest/download/hib-qr-code.zip) · [User guide](https://www.hansivar.no/hib-qr-code.html#how) · [Norsk veiledning](https://www.hansivar.no/no/hib-qr-code.html#how) · [Release history](https://github.com/hansivarno/hib-qr-code/releases)

WordPress 6.6+ · PHP 8.1+ · English and Norwegian Bokmål

## Features

- Create codes for web addresses, text, contact cards, Wi-Fi access, or calendar events.
- Choose colors and size, add a logo, and scan the preview before printing.
- Use a page’s own permalink or specify different content for each code.

## Install and update

- **From GitHub with [hub2wp](https://github.com/WP-Autoplugin/hub2wp)** — install `hansivarno/hib-qr-code` and keep release tracking enabled to receive updates in WordPress.
- **Manual installation** — download `hib-qr-code.zip` above, go to **Plugins → Add New Plugin → Upload Plugin**, select the ZIP and activate it. To get future releases from GitHub, set up tracking in hub2wp or install each new release manually.

Use one update source per installation. The WordPress.org update information in the packaged readme applies to directory installations once available.

## Get started

For a file, open HIB Tools → QR Code and go to Local generator. Choose a content type and complete the fields that appear. Check the preview and scan it on your phone. Download PNG for a document or SVG for scalable artwork. You can also print the code or copy the image in supported browsers. To display a code in a post, insert HIB QR Code and set its content in the block sidebar. Current page uses the published permalink. In the admin generator it uses your homepage.

```text
[hib_qr_code mode="url" value="https://example.org/program/" caption="Open the program" size="320"]
```

A QR image is readable by anyone who receives it. Use Local generator for private data and clear the fields after export. Block and shortcode content is stored with the post and can appear in revisions. Keep four clear squares around the code, use a dark foreground and try a shorter value if scanning fails. Logos force high correction and are left out of dense codes. Test a print at actual size.

## Screenshots

![A workshop page invites visitors to scan a QR code for the program.](.github/assets/screenshot-1.png)

A workshop page invites visitors to scan a QR code for the program.

![The settings page previews a code generated locally from the selected content.](.github/assets/screenshot-2.png)

The settings page previews a code generated locally from the selected content.

![The QR Code block in the WordPress editor.](.github/assets/screenshot-3.png)

The QR Code block in the WordPress editor.

![A QR code and its caption on a narrow phone screen.](.github/assets/screenshot-4.png)

A QR code and its caption on a narrow phone screen.

## Support and licensing

[Get help from HIB Tools](https://www.hansivar.no/shop/support/) · [Browse HIB Essentials](https://www.hansivar.no/shop/free/)

Released under [GPL-2.0-or-later](LICENSE.txt). See [credits and source information](readme.txt) for bundled libraries and fonts.

Stable tag: 1.0.1

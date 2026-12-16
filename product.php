<?php
/**
 * HIB QR Code settings and behavior.
 *
 * @package HIB_Essentials
 */

namespace HIB\Essentials\HibQrCode;

defined( 'ABSPATH' ) || exit;

/**
 * Define QR payload fields separately from persistent appearance settings.
 *
 * @return array Field definitions with labels for each mode.
 */
function qr_inputs(): array {
	return array(
		'mode'          => array(
			'type'    => 'select',
			'default' => 'current',
			'label'   => __( 'Content', 'hib-qr-code' ),
			'options' => array(
				'current' => __( 'Current page', 'hib-qr-code' ),
				'url'     => __( 'Website URL', 'hib-qr-code' ),
				'text'    => __( 'Plain text', 'hib-qr-code' ),
				'email'   => __( 'Email', 'hib-qr-code' ),
				'tel'     => __( 'Phone call', 'hib-qr-code' ),
				'sms'     => __( 'SMS', 'hib-qr-code' ),
				'wifi'    => __( 'Wi-Fi network', 'hib-qr-code' ),
				'vcard'   => __( 'Contact card', 'hib-qr-code' ),
				'geo'     => __( 'Map coordinates', 'hib-qr-code' ),
				'event'   => __( 'Calendar event', 'hib-qr-code' ),
			),
		),
		'value'         => array(
			'type'    => 'textarea',
			'literal' => true,
			'default' => '',
			'label'   => __( 'Value', 'hib-qr-code' ),
			'modes'   => array(
				'url'   => __( 'URL starting with https:// or http://', 'hib-qr-code' ),
				'text'  => __( 'Text', 'hib-qr-code' ),
				'email' => __( 'Email address', 'hib-qr-code' ),
				'tel'   => __( 'Phone number', 'hib-qr-code' ),
				'sms'   => __( 'Mobile number', 'hib-qr-code' ),
				'wifi'  => __( 'Network name (SSID)', 'hib-qr-code' ),
				'vcard' => __( 'Full name', 'hib-qr-code' ),
				'geo'   => __( 'Latitude, longitude (decimal degrees)', 'hib-qr-code' ),
				'event' => __( 'Event name', 'hib-qr-code' ),
			),
		),
		'note'          => array(
			'type'    => 'textarea',
			'default' => '',
			'literal' => true,
			'label'   => __( 'Extra information', 'hib-qr-code' ),
			'modes'   => array(
				'sms'   => __( 'Message', 'hib-qr-code' ),
				'email' => __( 'Subject', 'hib-qr-code' ),
				'vcard' => __( 'Organization', 'hib-qr-code' ),
				'event' => __( 'Location', 'hib-qr-code' ),
			),
		),
		'security'      => array(
			'type'    => 'select',
			'default' => 'WPA',
			'label'   => __( 'Wi-Fi security', 'hib-qr-code' ),
			'modes'   => array( 'wifi' => __( 'Wi-Fi security', 'hib-qr-code' ) ),
			'options' => array(
				'WPA'    => 'WPA / WPA2',
				'WEP'    => 'WEP',
				'nopass' => __( 'Open network', 'hib-qr-code' ),
			),
		),
		'password'      => array(
			'type'    => 'textarea',
			'literal' => true,
			'default' => '',
			'label'   => __( 'Wi-Fi password', 'hib-qr-code' ),
			'modes'   => array( 'wifi' => __( 'Wi-Fi password', 'hib-qr-code' ) ),
		),
		'contact_phone' => array(
			'type'    => 'text',
			'default' => '',
			'label'   => __( 'Phone', 'hib-qr-code' ),
			'modes'   => array( 'vcard' => __( 'Phone', 'hib-qr-code' ) ),
		),
		'contact_email' => array(
			'type'    => 'text',
			'default' => '',
			'label'   => __( 'Email', 'hib-qr-code' ),
			'modes'   => array( 'vcard' => __( 'Email', 'hib-qr-code' ) ),
		),
		'starts'        => array(
			'type'    => 'datetime-local',
			'default' => '',
			'label'   => __( 'Start time', 'hib-qr-code' ),
			'modes'   => array( 'event' => __( 'Start in local calendar time', 'hib-qr-code' ) ),
		),
		'ends'          => array(
			'type'    => 'datetime-local',
			'default' => '',
			'label'   => __( 'End time', 'hib-qr-code' ),
			'modes'   => array( 'event' => __( 'End in local calendar time', 'hib-qr-code' ) ),
		),
	);
}

/**
 * Describe settings, validation rules, and translated defaults.
 *
 * @return array Field definitions keyed by setting name.
 */
function fields(): array {
	$inputs = qr_inputs();
	foreach ( $inputs as $key => $field ) {
		$inputs[ $key ]['block_only'] = true;
	}
	return $inputs + array(
		'size'       => array(
			'type'    => 'number',
			'default' => 320,
			'min'     => 128,
			'max'     => 2048,
			'label'   => __( 'Size in pixels', 'hib-qr-code' ),
		),
		'foreground' => array(
			'type'    => 'color',
			'default' => '#172d35',
			'label'   => __( 'Code color', 'hib-qr-code' ),
		),
		'background' => array(
			'type'    => 'color',
			'default' => '#ffffff',
			'label'   => __( 'Background', 'hib-qr-code' ),
		),
		'margin'     => array(
			'type'    => 'number',
			'default' => 4,
			'min'     => 4,
			'max'     => 24,
			'label'   => __( 'Clear margin in modules', 'hib-qr-code' ),
			'help'    => __( 'Keep at least four clear squares on each side.', 'hib-qr-code' ),
		),
		'correction' => array(
			'type'    => 'select',
			'default' => 'M',
			'label'   => __( 'Error correction', 'hib-qr-code' ),
			'options' => array(
				'L' => __( 'L · Low', 'hib-qr-code' ),
				'M' => __( 'M · Medium', 'hib-qr-code' ),
				'Q' => __( 'Q · High', 'hib-qr-code' ),
				'H' => __( 'H · Highest', 'hib-qr-code' ),
			),
		),
		'logo'       => array(
			'type'    => 'media',
			'default' => 0,
			'label'   => __( 'Optional center logo', 'hib-qr-code' ),
			'help'    => __( 'Use a square, local PNG, JPEG or WebP. The logo uses high correction and stays under one fifth of the code width.', 'hib-qr-code' ),
		),
		'caption'    => array(
			'type'    => 'text',
			'default' => '',
			'label'   => __( 'Caption below the code', 'hib-qr-code' ),
			'help'    => __( 'Add a visible explanation or alternative to scanning.', 'hib-qr-code' ),
		),
	);
}

/**
 * Supply translated validation, export, and privacy messages.
 *
 * @return array Messages keyed by purpose.
 */
function qr_labels(): array {
	return array(
		'private'  => __( 'Block content is stored with this post, including revisions. Publishing makes the encoded data public. For private codes use the local generator in HIB Tools.', 'hib-qr-code' ),
		'invalid'  => __( 'Check the content and required fields.', 'hib-qr-code' ),
		'capacity' => __( 'This data does not fit. Shorten it or reduce error correction.', 'hib-qr-code' ),
		'small'    => __( 'Use a larger size to make scanning easier.', 'hib-qr-code' ),
		'contrast' => __( 'Choose a darker code on a lighter background for better contrast.', 'hib-qr-code' ),
		'logo'     => __( 'The logo covers some modules. Test the final code with a phone.', 'hib-qr-code' ),
		'skipped'  => __( 'Logo omitted. Choose a local raster image and a short payload.', 'hib-qr-code' ),
		'copied'   => __( 'Image copied.', 'hib-qr-code' ),
		'failed'   => __( 'Could not copy the image. Download the PNG instead.', 'hib-qr-code' ),
		'notReady' => __( 'Finish the code before exporting.', 'hib-qr-code' ),
		'required' => __( 'Required', 'hib-qr-code' ),
		'alt'      => __( 'QR code', 'hib-qr-code' ),
	);
}

/**
 * Load local previews and the site URL in the block editor.
 */
function boot(): void {
	add_action(
		'enqueue_block_editor_assets',
		static function () {
			enqueue_assets();
			wp_localize_script(
				SLUG . '-editor',
				'hibQRCodeEditor',
				array(
					'labels' => qr_labels(),
					'home'   => home_url( '/' ),
				)
			);
		},
		8
	);
}

/**
 * Load the bundled QR encoder locally before the view script.
 */
function extra_assets(): void {
	wp_enqueue_script( SLUG . '-lean', URL . 'lean-qr.js', array(), VERSION, true );
}

/**
 * Print the local generator outside the persistent payload workflow.
 */
function admin_extra(): void {
	?>
	<fieldset class="hib-qr-local" data-inputs="<?php echo esc_attr( wp_json_encode( qr_inputs() ) ); ?>">
		<legend><?php echo esc_html( __( 'Local generator', 'hib-qr-code' ) ); ?></legend>
		<p><?php echo esc_html( __( 'Only the appearance settings above are saved. These fields stay in this tab. The current page here is your homepage. Anyone who receives the QR image can read its contents.', 'hib-qr-code' ) ); ?></p>
		<div class="hib-qr-inputs"></div>
		<button type="button" class="button" data-qr-clear><?php echo esc_html( __( 'Clear local data', 'hib-qr-code' ) ); ?></button>
	</fieldset>
	<?php
}

/**
 * Expose only active QR payload fields and render tools in the admin preview.
 *
 * @param array $s       Normalized settings.
 * @param bool  $preview Whether this is an editor or settings preview.
 *
 * @return string HTML for the current context.
 */
function render( array $s, bool $preview = false ): string {
	$is_tool      = $preview && is_admin();
	$url          = ! $is_tool && is_singular() ? get_permalink( get_queried_object_id() ) : home_url( '/' );
	$s['current'] = $url ? $url : home_url( '/' );
	$s['logoUrl'] = '';
	if ( $s['logo'] && in_array( get_post_mime_type( $s['logo'] ), array( 'image/jpeg', 'image/png', 'image/webp' ), true ) ) {
		$s['logoUrl'] = (string) wp_get_attachment_image_url( $s['logo'], 'thumbnail' );
	}
	// Strip inactive values so switching modes never leaks unrelated fields in markup.
	foreach ( qr_inputs() as $key => $field ) {
		if ( isset( $field['modes'] ) && ! isset( $field['modes'][ $s['mode'] ] ) ) {
			unset( $s[ $key ] );
		}
	}
	if ( 'nopass' === ( $s['security'] ?? '' ) ) {
		unset( $s['password'] );
	}
	ob_start();
	?>
	<figure class="hib-qr-code" data-config="<?php echo esc_attr( wp_json_encode( $s, JSON_HEX_AMP | JSON_HEX_TAG | JSON_HEX_QUOT | JSON_HEX_APOS ) ); ?>" data-labels="<?php echo esc_attr( wp_json_encode( qr_labels() ) ); ?>">
		<div class="hib-qr-art" style="--hib-qr-size:<?php echo (int) $s['size']; ?>px"></div>
		<?php if ( '' !== $s['caption'] ) : ?>
			<figcaption><?php echo esc_html( $s['caption'] ); ?></figcaption>
		<?php endif; ?>
		<?php if ( $is_tool ) : ?>
			<div class="hib-qr-tools">
				<button type="button" data-qr-action="png"><?php echo esc_html( __( 'Download PNG', 'hib-qr-code' ) ); ?></button>
				<button type="button" data-qr-action="svg"><?php echo esc_html( __( 'Download SVG', 'hib-qr-code' ) ); ?></button>
				<button type="button" data-qr-action="copy" hidden><?php echo esc_html( __( 'Copy image', 'hib-qr-code' ) ); ?></button>
				<button type="button" data-qr-action="print"><?php echo esc_html( __( 'Print', 'hib-qr-code' ) ); ?></button>
			</div>
		<?php endif; ?>
		<div class="hib-qr-status" role="status"></div>
		<noscript><?php echo esc_html( __( 'Enable JavaScript to generate this QR code locally.', 'hib-qr-code' ) ); ?></noscript>
	</figure>
	<?php
	return ob_get_clean();
}

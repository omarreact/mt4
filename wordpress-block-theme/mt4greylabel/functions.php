<?php
/**
 * MT4GreyLabel theme.
 *
 * The site looks exactly like the MT4GreyLabel.io HTML site because it uses the same files: the Tailwind CDN,
 * the same tailwind.config.js, site.css and main.js, and the same HTML markup, stored as one Element block per
 * HTML element (inc/element-block.php) so each element can be edited on its own. The theme adds no CSS of its
 * own, and WordPress's own front-end CSS is switched off so it cannot change the design.
 *
 * @package mt4greylabel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'FGL_VERSION', '1.0.0' );
define( 'FGL_DIR', get_template_directory() );

require FGL_DIR . '/inc/no-wp-css.php';
require FGL_DIR . '/inc/structure.php';
require FGL_DIR . '/inc/element-block.php';
require FGL_DIR . '/inc/forms.php';
require FGL_DIR . '/inc/seo.php';
require FGL_DIR . '/inc/setup.php';

add_action( 'after_setup_theme', function () {
	add_theme_support( 'title-tag' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script' ) );
	// Block editor only: the HTML site's fonts, site.css and Tailwind's output for its classes, so Element blocks
	// look like the site in the editor. assets/editor/editor.css shows content that the site reveals with
	// scripts (scroll animations, slides, menus). Never loaded on the site, which uses the Tailwind CDN.
	add_theme_support( 'editor-styles' );
	add_editor_style( array(
		'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&family=Moderustic:wght@400;500;600;700;800&display=swap',
		'assets/css/site.css',
		'assets/editor/tailwind.css',
		'assets/editor/editor.css',
	) );
} );

/** <html> attributes of the HTML site. */
add_filter( 'language_attributes', function ( $output, $doctype ) {
	if ( 'html' !== $doctype || is_admin() ) {
		return $output;
	}
	return $output . ' class="scroll-smooth"';
}, 10, 2 );

/** <body> classes of the HTML site. */
add_filter( 'body_class', function ( $classes ) {
	return array_merge( $classes, explode( ' ', 'bg-navy-deep text-white antialiased overflow-x-hidden' ) );
} );

/** Head of the HTML site: theme colour, icons and font preconnects. */
add_action( 'wp_head', function () {
	echo '<meta name="theme-color" content="#000420">' . "\n";
	// A site icon chosen in Settings > General wins; otherwise the theme's brand icons.
	if ( ! has_site_icon() ) {
		echo '<link rel="icon" href="' . esc_url( get_theme_file_uri( 'assets/favicon.svg' ) ) . '" type="image/svg+xml">' . "\n";
		echo '<link rel="icon" href="' . esc_url( get_theme_file_uri( 'assets/favicon-32.png' ) ) . '" sizes="32x32" type="image/png">' . "\n";
		echo '<link rel="icon" href="' . esc_url( get_theme_file_uri( 'assets/favicon-16.png' ) ) . '" sizes="16x16" type="image/png">' . "\n";
		echo '<link rel="apple-touch-icon" href="' . esc_url( get_theme_file_uri( 'assets/apple-touch-icon.png' ) ) . '" sizes="180x180">' . "\n";
	}
	echo '<link rel="preconnect" href="https://fonts.googleapis.com">' . "\n";
	echo '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' . "\n";
}, 2 );

add_action( 'wp_enqueue_scripts', function () {
	// phpcs:ignore WordPress.WP.EnqueuedResourceParameters.MissingVersion -- the URL must stay as it is.
	wp_enqueue_style( 'fgl-fonts', 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&family=Moderustic:wght@400;500;600;700;800&display=swap', array(), null );
	wp_enqueue_style( 'fgl-site', get_theme_file_uri( 'assets/css/site.css' ), array(), FGL_VERSION );
	// phpcs:ignore WordPress.WP.EnqueuedResourceParameters.MissingVersion -- the URL must stay as it is.
	wp_enqueue_script( 'tailwindcss', 'https://cdn.tailwindcss.com', array(), null, false );
	wp_enqueue_script( 'fgl-tailwind-config', get_theme_file_uri( 'assets/js/tailwind.config.js' ), array( 'tailwindcss' ), FGL_VERSION, false );
	wp_enqueue_script( 'fgl-main', get_theme_file_uri( 'assets/js/main.js' ), array( 'fgl-wp' ), FGL_VERSION, array( 'in_footer' => true ) );
	wp_add_inline_script( 'fgl-main', 'window.MT4_FORM_ENDPOINT = ' . wp_json_encode( rest_url( 'mt4greylabel/v1/send' ) ) . ';', 'before' );
	wp_enqueue_script( 'fgl-wp', get_theme_file_uri( 'assets/js/wp.js' ), array(), FGL_VERSION, array( 'in_footer' => true ) );
	wp_localize_script( 'fgl-wp', 'fglWp', array(
		'home' => untrailingslashit( wp_make_link_relative( home_url( '/' ) ) ) . '/',
	) );
} );

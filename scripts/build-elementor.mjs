// Paquete para WordPress + Elementor, generado desde dist/ (correr después de build.mjs).
//   elementor/cesoft-child.zip   child theme de Hello Elementor: CSS, JS, imágenes, header y footer
//   elementor/paginas/*.html     contenido de cada página aprobada → 1 widget HTML de Elementor
//   elementor/raiz/              robots.txt, llms.txt y redirecciones (CSV)
//   elementor/00-LEEME.md        pasos de montaje + title / meta description para Rank Math
import { readFile, writeFile, mkdir, rm, cp, readdir } from 'node:fs/promises';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateRawSync } from 'node:zlib';
import site from '../site.config.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(root, 'dist');
const OUT = join(root, 'elementor');
const THEME = 'cesoft-child';
const THEME_DIR = join(OUT, THEME);
const THEME_URL = `/wp-content/themes/${THEME}`;
// Etiqueta de Google Ads que insertaba Google for WooCommerce en el sitio anterior (se conserva).
const GOOGLE_ADS = 'AW-18380240518';
const pageKey = (p) => (p.path === '/' ? 'inicio' : p.path.replaceAll('/', ''));

const read = (p) => readFile(p, 'utf8');
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

// --- Rutas de recursos -------------------------------------------------------
// En WordPress las imágenes viven en el child theme, no en /assets/.

const PHP_ASSETS = '<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/';

function rewriteAssets(html, prefix) {
  return html
    .replace(/\b(href|src)="\/assets\//g, `$1="${prefix}`)
    .replace(/\bsrcset="([^"]*)"/g, (_, set) => `srcset="${set.replace(/(^|,\s*)\/assets\//g, `$1${prefix}`)}"`);
}

// --- Partes del HTML generado -----------------------------------------------

const between = (html, start, end) => {
  const a = html.indexOf(start);
  const b = html.indexOf(end, a);
  return a < 0 || b < 0 ? '' : html.slice(a, b + end.length);
};

function pageParts(html) {
  const head = html.slice(0, html.indexOf('</head>'));
  const body = html.slice(html.indexOf('<body>') + '<body>'.length, html.lastIndexOf('</body>'));
  return {
    title: decode(head.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ''),
    description: decode(head.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ''),
    jsonLd: [...head.matchAll(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g)].map((m) => m[0]),
    header: body.slice(0, body.indexOf('<main')),
    main: between(body, '<main', '</main>'),
    footer: body.slice(body.indexOf('</main>') + '</main>'.length),
  };
}

// Menús: aria-current se calcula en PHP según la URL visitada.
const phpNav = (html) =>
  html
    .replace(/ aria-current="page"/g, '')
    .replace(/<li><a href="(\/[^"]*)">/g, `<li><a href="$1"<?php cesoft_current( '$1' ); ?>>`);

// --- Child theme -------------------------------------------------------------

const styleCss = `/*
Theme Name: Cesoft Child
Template: hello-elementor
Description: Rediseño cesoft.co — CSS, JS, imágenes, header y footer del prototipo (generado por npm run build:elementor; no editar a mano).
Version: ${site.lastmod}
Text Domain: cesoft-child
*/
`;

const functionsPhp = `<?php
/**
 * Cesoft Child — generado por scripts/build-elementor.mjs. No editar a mano:
 * los cambios se hacen en el prototipo y se regenera el paquete.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function cesoft_in_editor() {
	return did_action( 'elementor/loaded' )
		&& ( \\Elementor\\Plugin::$instance->preview->is_preview_mode() || \\Elementor\\Plugin::$instance->editor->is_edit_mode() );
}

/**
 * Clase .js en <html>: activa las animaciones de aparición.
 * En el editor de Elementor no se añade, para que todo el contenido se vea sin animar.
 */
add_action( 'wp_head', function () {
	if ( ! cesoft_in_editor() ) {
		echo "<script>document.documentElement.classList.add('js')</script>\\n";
	}
}, 1 );

/**
 * Fuentes, CSS y JS del prototipo. Se quitan los estilos de Hello Elementor:
 * el CSS del sitio trae su propio reset, header y footer.
 */
add_action( 'wp_enqueue_scripts', function () {
	$dir = get_stylesheet_directory();
	$uri = get_stylesheet_directory_uri();

	wp_dequeue_style( 'hello-elementor' );
	wp_dequeue_style( 'hello-elementor-theme-style' );
	wp_dequeue_style( 'hello-elementor-header-footer' );

	wp_enqueue_style( 'cesoft-fonts', 'https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700;800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap', array(), null );
	wp_enqueue_style( 'cesoft-site', $uri . '/assets/css/cesoft.css', array(), filemtime( $dir . '/assets/css/cesoft.css' ) );

	foreach ( array( 'main', 'field' ) as $js ) {
		wp_enqueue_script( 'cesoft-' . $js, $uri . '/assets/js/' . $js . '.js', array(), filemtime( $dir . '/assets/js/' . $js . '.js' ), array( 'strategy' => 'defer', 'in_footer' => true ) );
	}
}, 20 );

add_filter( 'wp_resource_hints', function ( $urls, $relation ) {
	if ( 'preconnect' === $relation ) {
		$urls[] = 'https://fonts.googleapis.com';
		$urls[] = array( 'href' => 'https://fonts.gstatic.com', 'crossorigin' );
	}
	return $urls;
}, 10, 2 );

/**
 * Google Ads (${GOOGLE_ADS}), conservado del sitio anterior.
 */
add_action( 'wp_head', function () {
	if ( cesoft_in_editor() || is_user_logged_in() ) {
		return;
	}
	?>
<script async src="https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GOOGLE_ADS}');</script>
	<?php
}, 5 );

/**
 * Páginas del prototipo: plantilla «Cesoft — página del prototipo» (page-templates/cesoft.php).
 * El contenido vive en el tema (paginas/*.html); en WordPress basta con crear la página con su slug.
 */
function cesoft_pagina() {
	static $data = null;
	if ( null === $data ) {
		$data = json_decode( file_get_contents( get_stylesheet_directory() . '/paginas/paginas.json' ), true );
	}
	if ( ! is_page() || 'page-templates/cesoft.php' !== get_page_template_slug() ) {
		return null;
	}
	$key = is_front_page() ? 'inicio' : get_post_field( 'post_name', get_queried_object_id() );
	return $data[ $key ] ?? null;
}

add_filter( 'seopress_titles_title', function ( $title ) {
	$p = cesoft_pagina();
	return $p ? $p['title'] : $title;
} );
add_filter( 'seopress_titles_desc', function ( $desc ) {
	$p = cesoft_pagina();
	return $p ? $p['description'] : $desc;
} );
add_filter( 'pre_get_document_title', function ( $title ) {
	$p = cesoft_pagina();
	return $p ? $p['title'] : $title;
}, 20 );

/**
 * En las páginas del prototipo manda el tema: ni el Theme Builder de Elementor Pro
 * (cabecera, pie, «Página individual») ni sus estilos se aplican.
 */
add_filter( 'template_include', function ( $template ) {
	return cesoft_pagina() ? get_stylesheet_directory() . '/page-templates/cesoft.php' : $template;
}, 9999 );

function cesoft_quitar_elementor() {
	if ( ! cesoft_pagina() ) {
		return;
	}
	foreach ( array( wp_styles(), wp_scripts() ) as $deps ) {
		foreach ( $deps->queue as $handle ) {
			if ( preg_match( '/^(elementor|e-|widget-|base-|global-|local-|font-awesome|swiper|eael|ha-)/', $handle ) ) {
				$deps === wp_styles() ? wp_dequeue_style( $handle ) : wp_dequeue_script( $handle );
			}
		}
	}
}
add_action( 'wp_enqueue_scripts', 'cesoft_quitar_elementor', 9999 );
add_action( 'wp_footer', 'cesoft_quitar_elementor', 1 );
add_action( 'wp_print_footer_scripts', 'cesoft_quitar_elementor', 1 );

/**
 * Lista de espera (/talleres-emoactivos/): los datos llegan por correo a inn@cesoft.co.
 * El formulario del prototipo se conecta aquí; mensajes de confirmación registrados en docs/pendientes.md.
 */
define( 'CESOFT_LISTA_DESTINO', 'inn@cesoft.co' );

function cesoft_formularios( $html ) {
	if ( false === strpos( $html, 'data-prototype' ) ) {
		return $html;
	}
	$campos = '<input type="hidden" name="action" value="cesoft_lista_espera">'
		. '<input type="hidden" name="cesoft_t" value="' . time() . '">'
		. '<div class="form__trap" aria-hidden="true" style="position:absolute;left:-9999px"><label>Sitio web <input type="text" name="sitio_web" tabindex="-1" autocomplete="off"></label></div>';
	$html = preg_replace( '/<form class="form" method="post" data-prototype([^>]*)>/', '<form class="form" method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"$1>' . $campos, $html );

	$estado = isset( $_GET['lista'] ) ? sanitize_key( wp_unslash( $_GET['lista'] ) ) : '';
	$mensajes = array(
		'ok'    => 'Gracias. Recibimos sus datos: le escribiremos cuando abra la próxima edición.',
		'error' => 'No pudimos enviar sus datos. Inténtelo de nuevo o escríbanos a inn@cesoft.co.',
	);
	$aviso = isset( $mensajes[ $estado ] ) ? '<p class="form__status form__status--' . $estado . '" role="status">' . esc_html( $mensajes[ $estado ] ) . '</p>' : '';
	return preg_replace( '#<p class="form__status"[^>]*>.*?</p>#s', $aviso, $html );
}

function cesoft_lista_espera() {
	$volver = home_url( '/talleres-emoactivos/' );
	$campo  = function ( $k ) {
		return isset( $_POST[ $k ] ) ? sanitize_text_field( wp_unslash( $_POST[ $k ] ) ) : '';
	};
	$t      = (int) $campo( 'cesoft_t' );
	$correo = sanitize_email( $campo( 'correo' ) );

	// Robots: campo trampa lleno o envío en menos de 3 segundos. Se responde como si fuera correcto.
	if ( '' !== $campo( 'sitio_web' ) || ( $t && time() - $t < 3 ) ) {
		wp_safe_redirect( add_query_arg( 'lista', 'ok', $volver ) . '#lista-de-espera' );
		exit;
	}

	$datos = array(
		'Nombre y apellido'   => $campo( 'nombre' ),
		'Correo electrónico'  => $correo,
		'Empresa'             => $campo( 'empresa' ),
		'Cargo'               => $campo( 'cargo' ),
		'Teléfono o WhatsApp' => $campo( 'telefono' ),
		'Ciudad'              => $campo( 'ciudad' ),
	);
	if ( ! is_email( $correo ) || in_array( '', $datos, true ) ) {
		wp_safe_redirect( add_query_arg( 'lista', 'error', $volver ) . '#lista-de-espera' );
		exit;
	}

	$cuerpo = "Nueva inscripción en la lista de espera del Webinar EmoActivo (cesoft.co/talleres-emoactivos/):" . PHP_EOL . PHP_EOL;
	foreach ( $datos as $k => $v ) {
		$cuerpo .= $k . ': ' . $v . PHP_EOL;
	}
	$cuerpo .= PHP_EOL . 'Fecha: ' . wp_date( 'Y-m-d H:i' ) . PHP_EOL;

	$ok = wp_mail(
		CESOFT_LISTA_DESTINO,
		'Lista de espera Webinar EmoActivo: ' . $datos['Nombre y apellido'],
		$cuerpo,
		array( 'Reply-To: ' . $datos['Nombre y apellido'] . ' <' . $correo . '>' )
	);
	wp_safe_redirect( add_query_arg( 'lista', $ok ? 'ok' : 'error', $volver ) . '#lista-de-espera' );
	exit;
}
add_action( 'admin_post_nopriv_cesoft_lista_espera', 'cesoft_lista_espera' );
add_action( 'admin_post_cesoft_lista_espera', 'cesoft_lista_espera' );

/** Popups del sitio anterior (Elementor Pro): no aparecen en las páginas del prototipo. */
add_action( 'wp_head', function () {
	if ( cesoft_pagina() ) {
		echo '<style>[data-elementor-type="popup"],.elementor-location-popup{display:none!important}</style>' . "\n";
	}
}, 99 );

add_filter( 'body_class', function ( $classes ) {
	return cesoft_pagina() ? array_values( array_filter( $classes, fn( $c ) => 0 !== strpos( $c, 'elementor' ) ) ) : $classes;
}, 99 );

/** El JSON-LD de cada página ya trae Organization y WebSite: SEOPress no duplica los suyos. */
foreach ( array( 'seopress_schemas_website_html', 'seopress_schemas_organization_html' ) as $cesoft_hook ) {
	add_filter( $cesoft_hook, function ( $html ) {
		return cesoft_pagina() ? '' : $html;
	}, 99 );
}

/** Copy sin aprobar: no se indexa. */
add_filter( 'wp_robots', function ( $robots ) {
	$p = cesoft_pagina();
	if ( $p && empty( $p['index'] ) ) {
		$robots = array( 'noindex' => true, 'nofollow' => true );
	}
	return $robots;
}, 99 );

/**
 * aria-current="page" en el menú para la página visitada.
 */
function cesoft_current( $path ) {
	$here = trailingslashit( (string) wp_parse_url( $_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH ) );
	if ( $here === $path ) {
		echo ' aria-current="page"';
	}
}
`;

// Si en Theme Builder se asigna un encabezado / pie de Elementor Pro, ese tiene prioridad.
const headerPhp = (header) => `<?php
/**
 * Encabezado del prototipo (src/partials/header.html). Generado: no editar a mano.
 */
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<?php if ( cesoft_pagina() || ! function_exists( 'elementor_theme_do_location' ) || ! elementor_theme_do_location( 'header' ) ) : ?>
${header.trimEnd()}
<?php endif; ?>
`;

const footerPhp = (footer) => `<?php
/**
 * Pie del prototipo (src/partials/footer.html). Generado: no editar a mano.
 */
?>
<?php if ( cesoft_pagina() || ! function_exists( 'elementor_theme_do_location' ) || ! elementor_theme_do_location( 'footer' ) ) : ?>
${footer.trimEnd()}
<?php endif; ?>
<?php wp_footer(); ?>
</body>
</html>
`;

// --- Zip (sin dependencias) --------------------------------------------------

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};

async function listFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  return entries.filter((e) => e.isFile()).map((e) => join(e.parentPath ?? e.path, e.name)).sort();
}

async function zipDir(dir, outFile) {
  const base = dirname(dir);
  const locals = [];
  const centrals = [];
  let offset = 0;
  for (const file of await listFiles(dir)) {
    const name = Buffer.from(relative(base, file).split('\\').join('/'));
    const data = await readFile(file);
    const packed = deflateRawSync(data, { level: 9 });
    const crc = crc32(data);
    // Fecha fija (2026-01-01 00:00) para que el zip sea reproducible
    const fields = (sig, central) => {
      const h = Buffer.alloc(central ? 46 : 30);
      h.writeUInt32LE(sig, 0);
      let p = 4;
      if (central) h.writeUInt16LE(20, p), (p += 2);
      for (const v of [20, 0x0800, 8, 0, ((2026 - 1980) << 9) | (1 << 5) | 1]) h.writeUInt16LE(v, p), (p += 2);
      h.writeUInt32LE(crc, p), h.writeUInt32LE(packed.length, p + 4), h.writeUInt32LE(data.length, p + 8);
      h.writeUInt16LE(name.length, p + 12);
      if (central) h.writeUInt32LE(offset, 42);
      return h;
    };
    const local = Buffer.concat([fields(0x04034b50, false), name, packed]);
    centrals.push(Buffer.concat([fields(0x02014b50, true), name]));
    locals.push(local);
    offset += local.length;
  }
  const cd = Buffer.concat(centrals);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(centrals.length, 8), end.writeUInt16LE(centrals.length, 10);
  end.writeUInt32LE(cd.length, 12), end.writeUInt32LE(offset, 16);
  await writeFile(outFile, Buffer.concat([...locals, cd, end]));
}

// --- Redirecciones (docs/mapa-navegacion-v7.md §8.1) -------------------------

async function redirects() {
  const md = await read(join(root, 'docs', 'mapa-navegacion-v7.md'));
  const section = md.slice(md.indexOf('8.1 Redirecciones'), md.indexOf('8.2 Las ocho'));
  const live = new Set(site.pages.filter((p) => p.status === 'aprobado').map((p) => p.path));
  return [...section.matchAll(/^\| (\/[^ |]*) \| (\/[^ |]*) \|/gm)]
    .filter(([, from, to]) => from !== to)
    .map(([, from, to]) => ({ from, to, ready: live.has(to) }));
}

// --- Build -------------------------------------------------------------------

async function buildElementor() {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(join(THEME_DIR, 'assets', 'css'), { recursive: true });
  await mkdir(join(OUT, 'paginas'), { recursive: true });
  await mkdir(join(OUT, 'raiz'), { recursive: true });

  const pages = site.pages.filter((p) => p.status !== 'pendiente');
  const parts = await Promise.all(pages.map(async (p) => ({ page: p, ...pageParts(await read(join(DIST, p.path, 'index.html'))) })));

  // Child theme
  const { header, footer } = parts[0];
  await writeFile(join(THEME_DIR, 'style.css'), styleCss);
  await writeFile(join(THEME_DIR, 'functions.php'), functionsPhp);
  await writeFile(join(THEME_DIR, 'header.php'), headerPhp(phpNav(rewriteAssets(header, PHP_ASSETS))));
  await writeFile(join(THEME_DIR, 'footer.php'), footerPhp(phpNav(rewriteAssets(footer, PHP_ASSETS))));
  await cp(join(DIST, 'assets', 'css', 'site.css'), join(THEME_DIR, 'assets', 'css', 'cesoft.css'));
  await cp(join(DIST, 'assets', 'js'), join(THEME_DIR, 'assets', 'js'), { recursive: true });
  await cp(join(DIST, 'assets', 'img'), join(THEME_DIR, 'assets', 'img'), { recursive: true });
  await cp(join(DIST, 'apple-touch-icon.png'), join(THEME_DIR, 'screenshot.png'));
  // Páginas dentro del tema + plantilla
  await mkdir(join(THEME_DIR, 'paginas'), { recursive: true });
  await mkdir(join(THEME_DIR, 'page-templates'), { recursive: true });
  const index = {};
  for (const { page, title, description, jsonLd, main } of parts) {
    const k = pageKey(page);
    index[k] = { title, description, path: page.path, index: page.status === 'aprobado' };
    await writeFile(join(THEME_DIR, 'paginas', k + '.html'), [
      ...jsonLd.map((s) => s.replaceAll('https://cesoft.co/assets/', `https://cesoft.co${THEME_URL}/assets/`)),
      rewriteAssets(main, `${THEME_URL}/assets/`),
      '',
    ].join('\n'));
  }
  await writeFile(join(THEME_DIR, 'paginas', 'paginas.json'), JSON.stringify(index, null, 2));
  await writeFile(join(THEME_DIR, 'page-templates', 'cesoft.php'), `<?php
/**
 * Template Name: Cesoft — página del prototipo
 * Muestra paginas/<slug>.html (o inicio.html en la portada). Generado: no editar a mano.
 */
get_header();
$p    = cesoft_pagina();
$file = get_stylesheet_directory() . '/paginas/' . ( is_front_page() ? 'inicio' : get_post_field( 'post_name', get_queried_object_id() ) ) . '.html';
if ( $p && is_readable( $file ) ) {
	echo cesoft_formularios( file_get_contents( $file ) ); // phpcs:ignore WordPress.Security.EscapeOutput -- HTML del prototipo verificado
} else {
	echo '<main id="contenido" class="section"><div class="container"><p>Contenido no encontrado para esta página.</p></div></main>';
}
get_footer();
`);
  await zipDir(THEME_DIR, join(OUT, `${THEME}.zip`));

  // Páginas: JSON-LD + <main>, con las URL de imágenes apuntando al child theme
  const rows = [];
  for (const { page, title, description, jsonLd, main } of parts) {
    const file = page.path === '/' ? 'inicio.html' : `${page.path.replaceAll('/', '')}.html`;
    const html = [
      `<!-- ${page.label ?? page.nav} (${page.path}) — generado desde el prototipo; no editar a mano. -->`,
      ...jsonLd.map((s) => s.replaceAll('https://cesoft.co/assets/', `https://cesoft.co${THEME_URL}/assets/`)),
      rewriteAssets(main, `${THEME_URL}/assets/`),
      '',
    ].join('\n');
    await writeFile(join(OUT, 'paginas', file), html);
    rows.push({ page, file, title, description });
  }

  // Raíz del sitio
  await cp(join(DIST, 'robots.txt'), join(OUT, 'raiz', 'robots.txt'));
  await cp(join(DIST, 'llms.txt'), join(OUT, 'raiz', 'llms.txt'));
  const redirs = await redirects();
  const csv = (list) => ['source,target,regex,code', ...list.map((r) => `${r.from},${r.to},0,301`)].join('\n') + '\n';
  await writeFile(join(OUT, 'raiz', 'redirecciones-ya.csv'), csv(redirs.filter((r) => r.ready)));
  await writeFile(join(OUT, 'raiz', 'redirecciones-pendientes.csv'), csv(redirs.filter((r) => !r.ready)));

  await writeFile(join(OUT, '00-LEEME.md'), leeme(rows, redirs));
  console.log(`✓ Paquete Elementor listo en elementor/ — ${rows.length} páginas, ${THEME}.zip, ${redirs.filter((r) => r.ready).length}/${redirs.length} redirecciones activables`);
}

const leeme = (rows, redirs) => `# Montaje en WordPress + Elementor — cesoft.co

Generado con \`npm run build:elementor\` el ${new Date().toISOString().slice(0, 10)}. **No editar estos archivos a mano**: los cambios se hacen
en el prototipo (\`src/\`) y se vuelve a generar el paquete. Así el sitio en WordPress siempre es idéntico a la vista previa aprobada.

## Archivos

| Archivo | Qué es | Dónde va |
| --- | --- | --- |
| \`${THEME}.zip\` | Child theme de Hello Elementor: CSS, JS (menú, animaciones, red INN), imágenes, **header y footer** | Apariencia → Temas → Añadir → Subir tema → Activar |
${rows.map((r) => `| \`paginas/${r.file}\` | ${r.page.label ?? r.page.nav} (\`${r.page.path}\`), con su JSON-LD | Página → 1 widget HTML |`).join('\n')}
| \`raiz/robots.txt\` | robots con acceso explícito a buscadores de IA | Rank Math → Ajustes generales → Editar robots.txt |
| \`raiz/llms.txt\` | Resumen del sitio para motores de IA | Raíz del hosting (junto a wp-config.php) |
| \`raiz/redirecciones-ya.csv\` | 301 del mapa v7 §8.1 cuyo destino ya está publicado | Plugin Redirection → Importar/Exportar |
| \`raiz/redirecciones-pendientes.csv\` | 301 cuyo destino aún no tiene copy | Importar cuando se publique cada página destino |

## Pasos

1. **Tema padre:** instalar y dejar instalado **Hello Elementor** (no hace falta activarlo).
2. **Child theme:** subir \`${THEME}.zip\` y **activarlo**. Trae el header y el footer del prototipo; no hay que armarlos en Elementor.
   Si en Theme Builder (Elementor Pro) hay un encabezado o pie asignado a «Todo el sitio», **desactivarlo**: tiene prioridad sobre el del tema.
3. **Elementor → Ajustes:**
   - *Avanzado → Google Fonts:* Deshabilitar (las carga el tema). *Font Awesome:* desactivar si no se usa en otras páginas.
   - *Características:* activar Optimized DOM Output, Improved Asset Loading, Improved CSS Loading.
   - *Sitio (Site Settings) → Tipografía y Colores globales:* dejar sin valores de enlace/títulos, para que manden los del CSS del tema.
4. **Cada página** (crear o editar, con el slug indicado):
   - Atributos de página → Plantilla: **Elementor ancho completo** (Elementor Full Width).
   - En Elementor: un contenedor a **ancho completo**, padding 0, gap 0 → **1 widget HTML** con el contenido **completo** del archivo.
   - Rank Math: título y descripción exactos de la tabla de abajo. En la pestaña *Schema*, quitar el schema de la página
     (el JSON-LD ya viene en el archivo; dos grafos de Organization se contradicen).
5. **Inicio:** Ajustes → Lectura → «Una página estática» → Portada: la página del paso 4 con \`inicio.html\`.
6. **Icono del sitio:** Apariencia → Personalizar → Identidad del sitio → subir \`content/media/marca/\` o \`src/static/apple-touch-icon.png\`.
7. **Cachés:** vaciar la caché del plugin / hosting y Elementor → Herramientas → Regenerar CSS y datos. Revisar la página **publicada**, no el editor.

## Páginas

| Archivo | Slug | Title (Rank Math) | Meta description (Rank Math) |
| --- | --- | --- | --- |
${rows.map((r) => `| \`${r.file}\` | \`${r.page.path}\` | ${r.title} | ${r.description} |`).join('\n')}

Las páginas **pendientes de copy** (${site.pages.filter((p) => p.status !== 'aprobado').map((p) => `\`${p.path}\``).join(', ')}) no se exportan.
El menú ya las enlaza: mientras no existan, dejar en esas URL la página actual o una provisional.

## Redirecciones

${redirs.filter((r) => r.ready).length} de ${redirs.length} se pueden activar ya. Las demás apuntan a páginas sin copy todavía; activarlas antes mandaría a un 404.

## Notas

- Las imágenes se sirven desde el tema (\`${THEME_URL}/assets/img/\`), no desde la biblioteca de medios: no hay que subir nada.
  Esto supone WordPress instalado en la raíz del dominio.
- En el editor de Elementor las secciones se ven sin animaciones (a propósito). Las animaciones y la red INN se ven en la página publicada.
- Para cambiar textos o estilos: editar el prototipo, \`npm run check:copy\`, \`npm run build:elementor\`, volver a subir el zip
  (Apariencia → Temas → borrar la versión anterior → subir) y/o volver a pegar el HTML de la página.
`;

buildElementor().catch((err) => {
  console.error(err);
  process.exit(1);
});

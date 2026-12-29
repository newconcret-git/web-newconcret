/**
 * NEWCONCRET — scripts/productos-paginas.js
 * Genera una página con dirección propia por producto: /producto/<nombre>/
 * Fuentes: assets/data/productos.js (catálogo) y scripts/fichas-productos.js (ficha técnica).
 * Se ejecuta con `npm run seo` y al guardar productos desde el panel. Idempotente.
 *
 * - La dirección sale del nombre. Debe coincidir con urlProducto() de assets/js/layout.js.
 * - Sin JSON-LD de tipo Product: Google exige precio y los precios los publica la tienda.
 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const { DOMAIN, ORG, label } = require('./seo-config');
const ROOT = path.join(__dirname, '..'), DIR = path.join(ROOT, 'producto');
const MARCA = '<!-- generado por scripts/productos-paginas.js · no editar a mano -->';
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const urlDe = p => '/producto/' + slug(p.nombre) + '/';

function catalogo() {
  const code = fs.readFileSync(path.join(ROOT, 'assets/data/productos.js'), 'utf8').replace(/const\s+productos\s*=/, 'var productos =');
  const s = {}; vm.createContext(s); vm.runInContext(code, s);
  const vistos = new Set();
  return (s.productos || []).filter(p => {
    const k = slug(p.nombre);
    if (p.visible === false || !k || vistos.has(k)) return false;
    vistos.add(k); return true;
  });
}
const rutasDe = p => (p.rutas || []).map(r => [r['sección'] || r.seccion, r['categoría'] || r.categoria, r['subcategoría'] || r.subcategoria].filter(Boolean).join('/'));
function categoria(p) {
  return rutasDe(p).filter(r => fs.existsSync(path.join(ROOT, r, 'index.html'))).sort((a, b) => b.split('/').length - a.split('/').length)[0] || '';
}
function corta(t, n) { if (t.length <= n) return t; const c = t.slice(0, n - 1); return c.slice(0, c.lastIndexOf(' ')).replace(/[,;:.]$/, '') + '…'; }

const CABEZA = `<!-- Consent Mode -->
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
(function(){var g='denied';try{if(localStorage.getItem('nc_consent')==='all')g='granted';}catch(e){}
gtag('consent','default',{ad_storage:g,ad_user_data:g,ad_personalization:g,analytics_storage:g,
functionality_storage:'granted',security_storage:'granted',wait_for_update:500});})();</script>
<!-- End Consent Mode -->
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PKMHC975');</script>
<!-- End Google Tag Manager -->`;

function pagina(p, todos, fichas, guias) {
  const f = fichas[p.id] || {}, url = DOMAIN + urlDe(p), cat = categoria(p), segs = cat ? cat.split('/') : [];
  const specs = (f.specs && f.specs.length >= 2) ? f.specs : (p.specs || []).map(s => [s.clave, s.valor]);
  const texto = f.texto || '';
  const tienda = p.storeUrl && !/\.pdf$/i.test(p.storeUrl) ? p.storeUrl : '';
  const wa = 'https://wa.me/5492342464082?text=' + encodeURIComponent('Hola, me interesa el producto: ' + p.nombre);
  const titulo = p.nombre + ' | ' + ORG.name, desc = corta(p.descripcion || p.nombre, 155);
  const img = !p.imagen ? ORG.logo : /^https?:/.test(p.imagen) ? p.imagen : DOMAIN + p.imagen;
  const migas = [['Inicio', '/']]; let acc = '/';
  segs.forEach(s => { acc += s + '/'; migas.push([label(s), acc]); });
  migas.push([p.nombre, urlDe(p)]);
  const rel = cat ? todos.filter(q => q.id !== p.id && rutasDe(q).includes(cat)).slice(0, 4) : [];
  const guia = guias[cat];
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', itemListElement: migas.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: DOMAIN + u })) },
    { '@type': 'WebPage', '@id': url, url, name: p.nombre, description: p.descripcion, primaryImageOfPage: { '@type': 'ImageObject', url: img }, publisher: { '@id': ORG.id }, inLanguage: 'es-AR' }
  ] };
  return `<!DOCTYPE html>
${MARCA}
<html lang="es">
<head>
<meta charset="UTF-8">
${CABEZA}
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="icon" href="/favicon.ico">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${ORG.name}">
<meta property="og:locale" content="es_AR">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${esc(img)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="../../assets/css/estilo.css?v=45">
<link rel="stylesheet" href="../../assets/css/nav.css?v=2.0">
<script type="application/ld+json">
${JSON.stringify(ld, null, 2).replace(/</g, '\\u003c')}
</script>
</head>
<body>
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-PKMHC975"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
<div id="nav-placeholder"></div>

<main class="nc-prod">
  <nav class="nc-prod-migas" aria-label="Ubicación">${migas.map(([n, u], i) => i === migas.length - 1 ? `<span aria-current="page">${esc(n)}</span>` : `<a href="${u}">${esc(n)}</a>`).join(' <span aria-hidden="true">/</span> ')}</nav>
  <div class="nc-prod-top">
    <div class="nc-prod-foto"><img src="${esc(p.imagen)}" alt="${esc(p.nombre)}"></div>
    <div class="nc-prod-info">
      <h1>${esc(p.nombre)}</h1>
      <p class="nc-prod-res">${esc(p.descripcion)}</p>
      ${texto ? `<p>${esc(texto)}</p>` : ''}
      <div class="nc-prod-acts">
        ${tienda ? `<a class="nc-prod-btn nc-prod-btn-p" href="${esc(tienda)}" target="_blank" rel="noopener">Ver en la tienda</a>` : ''}
        <a class="nc-prod-btn${tienda ? '' : ' nc-prod-btn-p'}" href="${esc(wa)}" target="_blank" rel="noopener">Consultar por WhatsApp</a>
        ${p.pdfUrl ? `<a class="nc-prod-btn" href="${esc(p.pdfUrl)}" target="_blank" rel="noopener">Ficha técnica (PDF)</a>` : ''}
      </div>
    </div>
  </div>
  ${specs.length ? `<section class="nc-prod-sec"><h2>Características técnicas</h2>
  <table class="nc-prod-tabla"><tbody>${specs.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table></section>` : ''}
  ${guia ? `<section class="nc-prod-sec"><h2>${esc(guia.titulo)}</h2><p>${esc(guia.resumen)}</p><p><a href="/${cat}/">Ver la guía completa</a></p></section>` : ''}
  ${rel.length ? `<section class="nc-prod-sec"><h2>Productos relacionados</h2><div class="nc-prod-rel">${rel.map(q => `<a href="${urlDe(q)}"><img src="${esc(q.imagen)}" alt="" loading="lazy"><span>${esc(q.nombre)}</span></a>`).join('')}</div></section>` : ''}
</main>

<div id="footer-placeholder"></div>
<script src="../../assets/js/layout.js?v=4.2"></script>
<script src="../../assets/js/main.js?v=1.2"></script>
<script src="../../assets/js/nav.js?v=3.0"></script>
</body>
</html>
`;
}

function run() {
  // Releer siempre: al guardar desde el panel el proceso ya está en marcha.
  const fichas = require('./fichas-productos'), guias = require('./contenido-categorias');
  const todos = catalogo(), vigentes = new Set(); let n = 0;
  for (const p of todos) {
    const s = slug(p.nombre), dir = path.join(DIR, s), out = path.join(dir, 'index.html'), html = pagina(p, todos, fichas, guias);
    vigentes.add(s);
    // El menú para lectores sin JavaScript lo completa contenido.js: se compara sin ese bloque.
    const previo = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
    const m = previo.match(/<!-- nc-menu:start[\s\S]*?nc-menu:end -->/);
    const final = m ? html.replace('<div id="nav-placeholder"></div>', () => '<div id="nav-placeholder">' + m[0] + '</div>') : html;
    if (final !== previo) { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(out, final, 'utf8'); n++; }
  }
  // Producto quitado u oculto: se elimina solo su página generada.
  if (fs.existsSync(DIR)) for (const d of fs.readdirSync(DIR)) {
    const f = path.join(DIR, d, 'index.html');
    if (!vigentes.has(d) && fs.existsSync(f) && fs.readFileSync(f, 'utf8').includes(MARCA)) { fs.unlinkSync(f); fs.rmdirSync(path.join(DIR, d)); }
  }
  console.log('Páginas de producto: ' + todos.length + ' (modificadas: ' + n + ')');
  return todos.length;
}
module.exports = { run, slug, urlDe, catalogo };
if (require.main === module) run();

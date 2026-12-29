/**
 * NEWCONCRET — scripts/contenido.js
 * Escribe en el HTML lo que antes solo existía al ejecutar JavaScript, para que lo lean
 * también los buscadores y asistentes de IA que no lo ejecutan. Idempotente.
 *   1. Listado de productos dentro de #productGrid (main JS lo reemplaza por las tarjetas).
 *   2. Guía técnica de la categoría (scripts/contenido-categorias.js).
 *   3. Menú básico en <noscript>.
 * Se ejecuta con `npm run seo` (antes de seo.js). Volver a correrlo si cambia el catálogo.
 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const GUIAS = require('./contenido-categorias');
const { SECTIONS } = require('./seo-config');
const { urlDe } = require('./productos-paginas');
const ROOT = path.join(__dirname, '..');
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function productos() {
  const code = fs.readFileSync(path.join(ROOT, 'assets/data/productos.js'), 'utf8').replace(/const\s+productos\s*=/, 'var productos =');
  const s = {}; vm.createContext(s); vm.runInContext(code, s); return s.productos || [];
}
const bajo = (lista, ruta) => {
  const ids = new Set();
  return lista.filter(p => {
    if (p.visible === false || ids.has(p.id)) return false;
    const ok = !ruta || (p.rutas || []).some(r => {
      const j = [r['sección'] || r.seccion, r['categoría'] || r.categoria, r['subcategoría'] || r.subcategoria].filter(Boolean).join('/');
      return j === ruta || j.startsWith(ruta + '/');
    });
    if (ok) ids.add(p.id);
    return ok;
  });
};

function itemHtml(p) {
  const specs = (p.specs || []).map(s => `${esc(s.clave)}: ${esc(s.valor)}`).join('. ');
  const l = [`<a href="${urlDe(p)}">Ver características</a>`];
  if (p.storeUrl && !/\.pdf$/i.test(p.storeUrl)) l.push(`<a href="${esc(p.storeUrl)}">Ver ${esc(p.nombre)} en la tienda</a>`);
  if (p.pdfUrl) l.push(`<a href="${esc(p.pdfUrl)}">Ficha técnica (PDF)</a>`);
  return `<article class="nc-static-item"><h2><a href="${urlDe(p)}">${esc(p.nombre)}</a></h2><p>${esc(p.descripcion)}</p>${specs ? `<p>${specs}.</p>` : ''}${l.length ? `<p>${l.join(' · ')}</p>` : ''}</article>`;
}

function guiaHtml(g) {
  const h = [`<section class="nc-guia" aria-labelledby="nc-guia-t"><div class="nc-guia-in">`,
    `<h2 id="nc-guia-t">${esc(g.titulo)}</h2>`, `<p class="nc-guia-res">${esc(g.resumen)}</p>`];
  if (g.tabla) {
    h.push(`<h3>${esc(g.tabla.titulo)}</h3><div class="nc-guia-tw" tabindex="0" role="region" aria-label="${esc(g.tabla.titulo)}"><table><thead><tr>${g.tabla.cab.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>`);
    g.tabla.filas.forEach(f => h.push(`<tr>${f.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`));
    h.push(`</tbody></table></div>${g.tabla.nota ? `<p class="nc-guia-nota">${esc(g.tabla.nota)}</p>` : ''}`);
  }
  if (g.pasos) h.push(`<h3>${esc(g.pasos.titulo)}</h3><ol>${g.pasos.items.map(i => `<li>${esc(i)}</li>`).join('')}</ol>${g.pasos.nota ? `<p class="nc-guia-nota">${esc(g.pasos.nota)}</p>` : ''}`);
  if (g.faq) h.push(`<h3>Preguntas frecuentes</h3><div class="nc-guia-faq">${g.faq.map(([q, a]) => `<div><h4>${esc(q)}</h4><p>${esc(a)}</p></div>`).join('')}</div>`);
  if (g.links) h.push(`<nav class="nc-guia-links" aria-label="Seguir leyendo">${g.links.map(([t, u]) => `<a href="${esc(u)}">${esc(t)}</a>`).join('')}</nav>`);
  h.push('</div></section>');
  return h.join('\n');
}

const M = n => [`<!-- nc-${n}:start (auto — scripts/contenido.js) -->`, `<!-- nc-${n}:end -->`];
function quitar(html, n) { const [a, b] = M(n); const i = html.indexOf(a), j = html.indexOf(b); return i < 0 || j < 0 ? html : html.slice(0, i) + html.slice(j + b.length); }
const poner = (n, c) => { const [a, b] = M(n); return a + '\n' + c + '\n' + b; };

const MENU = '<noscript><nav aria-label="Menú principal"><a href="/">Inicio</a> ' +
  Object.entries(SECTIONS).map(([k, s]) => `<a href="/${k}/">${esc(s.label)}</a>`).join(' ') +
  ' <a href="/proteccion/">Fórmula NC</a> <a href="/productos/">Productos</a> <a href="/calculadora/">Calculadora</a> <a href="/capacitacion/">Capacitaciones</a> <a href="/blog/">Blog</a> <a href="/nosotros/">Nosotros</a> <a href="/contacto/">Contacto</a></nav></noscript>';

function run() {
  const lista = productos(); let n = 0;
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) { if (!/^(node_modules|\.git|\.claude|admin|scripts|assets|docs|alternativa)$/.test(e.name)) walk(full); continue; }
      if (e.name !== 'index.html') continue;
      const ruta = path.relative(ROOT, dir).replace(/\\/g, '/');
      const orig = fs.readFileSync(full, 'utf8'); let h = orig;

      h = quitar(h, 'menu').replace(/(<div id="nav-placeholder">)\s*(<\/div>)/, (_, a, b) => a + poner('menu', MENU) + b);

      h = quitar(h, 'productos').replace(/(<div[^>]*id="productGrid"[^>]*>)\s*(?:<!-- Cards rendered by JS -->)?\s*(<\/div>)/, (_, a, b) => {
        const l = bajo(lista, ruta === 'productos' ? '' : ruta);
        return l.length ? a + poner('productos', l.map(itemHtml).join('\n')) + b : a + b;
      });

      h = quitar(h, 'guia');
      if (GUIAS[ruta]) {
        const ancla = ruta === 'calculadora' ? '<!-- ═══════════ CTA ═══════════ -->' : '<!-- ══ FINAL CTA ══ -->';
        if (!h.includes(ancla)) throw new Error('Falta el ancla de la guía en ' + ruta);
        h = h.replace(ancla, () => poner('guia', guiaHtml(GUIAS[ruta])) + ancla);
      }
      if (h !== orig) { fs.writeFileSync(full, h, 'utf8'); n++; }
    }
  })(ROOT);
  console.log('Contenido estático: ' + n + ' páginas modificadas');
}
module.exports = { run };
if (require.main === module) run();

/* Espejo · Tejidos: guía de materiales por temporada y prenda + escáner de etiquetas (lectura de la etiqueta gratis en el móvil con Tesseract) */
const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const en = () => (localStorage.getItem('espejo_lang') || '"es"').includes('en'), T = (a, b) => en() ? b : a;
/* fibras: nombres en las etiquetas (ES, EN, FR, IT, DE, PT), calidad base 1-10 y nota */
const FIB = [
  ['cachemir', /cachemir[ae]?|cashmere|kaschmir/i, 10, 'Cachemir', 'Cashmere', 'Muy cálido y suave. Lávalo a mano y guárdalo doblado.', 'Very warm and soft. Hand wash and store folded.'],
  ['alpaca', /alpaca|alpaga/i, 9, 'Alpaca', 'Alpaca', 'Más cálida que la lana y apenas hace bolitas.', 'Warmer than wool and barely pills.'],
  ['mohair', /mohair|moh[aá]ir/i, 8, 'Mohair', 'Mohair', 'Ligero y con mucho volumen; cálido para su peso.', 'Light and lofty; very warm for its weight.'],
  ['merino', /merino|m[eé]rinos/i, 9, 'Lana merino', 'Merino wool', 'Abriga sin picar, regula la temperatura y no huele.', 'Warm without itching, regulates temperature, resists odour.'],
  ['lana', /\blana\b|\bwool\b|laine|\bwolle\b|\bl[ãa]\b|lana vergine|virgin wool/i, 8, 'Lana', 'Wool', 'Abriga, respira y dura años si la cuidas.', 'Warm, breathable and lasts for years with care.'],
  ['seda', /\bseda\b|\bsilk\b|\bsoie\b|\bseide\b|\bseta\b/i, 9, 'Seda', 'Silk', 'Noble y fresca. Lavado delicado o en seco.', 'Luxurious and cool. Delicate wash or dry clean.'],
  ['lino', /\blino\b|linen|\blin\b|leinen|\blinho\b/i, 9, 'Lino', 'Linen', 'El mejor para el calor: fresco y cada vez más bonito con los lavados.', 'Best for heat: cool and gets nicer with every wash.'],
  ['ramio', /ramio|ramie/i, 7, 'Ramio', 'Ramie', 'Parecido al lino, fresco y resistente.', 'Similar to linen, cool and strong.'],
  ['algodon_org', /(algod[oó]n|cotton|coton|cotone|baumwolle)\s*(org[aá]nico|organic|biologique|bio)/i, 9, 'Algodón orgánico', 'Organic cotton', 'Algodón de cultivo más sostenible; suele ser de buena fibra.', 'More sustainably grown cotton, usually good fibre.'],
  ['algodon', /algod[oó]n|cotton|coton|cotone|baumwolle|algod[aã]o/i, 7, 'Algodón', 'Cotton', 'Transpirable y fácil de cuidar. Mejor si es de fibra larga (pima, egipcio).', 'Breathable and easy care. Best when long-staple (pima, Egyptian).'],
  ['lyocell', /lyocell|tencel/i, 8, 'Lyocell (Tencel)', 'Lyocell (Tencel)', 'Fibra de madera fresca, suave y más sostenible que la viscosa.', 'Cool, soft wood fibre, greener than viscose.'],
  ['modal', /\bmodal\b/i, 7, 'Modal', 'Modal', 'Suave y con buena caída; algo más resistente que la viscosa.', 'Soft with nice drape; sturdier than viscose.'],
  ['cupro', /cupro|bemberg/i, 7, 'Cupro', 'Cupro', 'Forro de calidad: fresco y sedoso.', 'Quality lining: cool and silky.'],
  ['viscosa', /viscos[ae]|rayon|rayonne/i, 5, 'Viscosa', 'Viscose', 'Bonita caída y fresca, pero encoge y se deforma si no la cuidas.', 'Lovely drape and cool, but shrinks and warps without care.'],
  ['acetato', /acetat[oe]|acetate/i, 4, 'Acetato', 'Acetate', 'Brillo bonito pero delicado; se marca y se rompe con facilidad.', 'Pretty sheen but fragile; marks and tears easily.'],
  ['cuero', /cuero|\bpiel\b|leather|\bcuir\b|\bpelle\b|leder/i, 9, 'Piel', 'Leather', 'Dura muchísimo y mejora con el uso.', 'Lasts for ages and improves with wear.'],
  ['elastano', /elast[aá]n[oe]?|elastane|spandex|lycra|[eé]lasthanne|elasthan/i, 5, 'Elastano', 'Elastane', 'En poca cantidad (1-3 %) da comodidad; con mucho, la prenda se da de sí antes.', 'A little (1-3%) adds comfort; a lot makes the piece lose shape sooner.'],
  ['poliamida', /poliamida|polyamide|nylon|nailon|polyamid/i, 4, 'Poliamida (nailon)', 'Polyamide (nylon)', 'Resistente pero poco transpirable; en punto suele hacer bolitas.', 'Tough but not breathable; pills in knitwear.'],
  ['poliester_rec', /(poli[eé]ster|polyester)\s*(reciclado|recycled|recycl[eé])/i, 4, 'Poliéster reciclado', 'Recycled polyester', 'Mejor para el planeta que el normal, pero igual de poco transpirable.', 'Better for the planet than virgin, but just as unbreathable.'],
  ['poliester', /poli[eé]ster|polyester|poliestere/i, 3, 'Poliéster', 'Polyester', 'Barato y resistente, pero no respira, coge olor y en punto hace bolitas.', 'Cheap and tough, but doesn’t breathe, holds odour and pills in knits.'],
  ['acrilico', /acr[ií]lic[oa]?|acrylic|acrylique|acrilico/i, 2, 'Acrílico', 'Acrylic', 'Imita la lana pero no abriga igual y hace bolitas en pocas puestas.', 'Imitates wool but isn’t as warm and pills within a few wears.'],
];
const TYPES = { jersey: ['Jersey o punto', 'Jumper or knit'], abrigo: ['Abrigo', 'Coat'], vaquero: ['Vaquero', 'Jeans'], camiseta: ['Camiseta o top', 'T-shirt or top'], camisa: ['Camisa o blusa', 'Shirt or blouse'], vestido: ['Vestido o falda', 'Dress or skirt'], pantalon: ['Pantalón de vestir', 'Tailored trousers'], verano: ['Prenda de verano', 'Summer piece'] };
/* ajuste de cada fibra según el tipo de prenda */
const ADJ = { jersey: { cachemir: 1, alpaca: 1, merino: 1, lana: 1, mohair: 1, algodon: 0, acrilico: -1, poliester: -1, poliamida: -1, viscosa: -2 }, abrigo: { lana: 1, cachemir: 1, alpaca: 1, poliester: -1, acrilico: -1, viscosa: -2 }, vaquero: { algodon: 2, algodon_org: 1, lyocell: 0, poliester: -1 }, camiseta: { algodon: 1, algodon_org: 1, lino: 0, lyocell: 0, modal: 1, poliester: -2 }, camisa: { algodon: 1, lino: 0, seda: 0, lyocell: 0, poliester: -2 }, vestido: { seda: 0, viscosa: 1, lino: 0, poliester: -1, acetato: 0 }, pantalon: { lana: 1, algodon: 0, poliester: -1, viscosa: 0 }, verano: { lino: 1, algodon: 1, seda: 0, ramio: 1, lyocell: 1, poliester: -2, acrilico: -2, lana: -3 } };
function parse(text) {
  const t = text.replace(/\n/g, ' ').replace(/[|]/g, ' ').replace(/(\d)\s*,\s*(\d)/g, '$1.$2'), out = {};
  for (const f of FIB) { const re = new RegExp('(\\d{1,3}(?:\\.\\d)?)\\s*%\\s*(?:de\\s+)?(?:' + f[1].source + ')|(?:' + f[1].source + ')\\s*[:\\-]?\\s*(\\d{1,3}(?:\\.\\d)?)\\s*%', 'gi'); let m;
    while ((m = re.exec(t))) { const n = parseFloat(m[1] || m[m.length - 1]); if (n > 0 && n <= 100) out[f[0]] = Math.max(out[f[0]] || 0, n); }
    if (!out[f[0]] && f[1].test(t) && !/\d/.test(t)) out[f[0]] = 100; }
  if (out.algodon_org && out.algodon && out.algodon <= out.algodon_org) delete out.algodon; if (out.poliester_rec && out.poliester) delete out.poliester; if (out.merino && out.lana && out.lana <= out.merino) delete out.lana;
  return out;
}
function judge(comp, type) {
  const keys = Object.keys(comp); if (!keys.length) return null; const tot = keys.reduce((a, k) => a + comp[k], 0) || 1; let sc = 0;
  keys.forEach(k => { const f = FIB.find(x => x[0] === k); sc += (f[2] + ((ADJ[type] || {})[k] || 0)) * comp[k] / tot; });
  const el = comp.elastano || 0, syn = (comp.poliester || 0) + (comp.acrilico || 0) + (comp.poliamida || 0) + (comp.poliester_rec || 0), nat = ['cachemir', 'alpaca', 'mohair', 'merino', 'lana'].reduce((a, k) => a + (comp[k] || 0), 0);
  const notes = [];
  if (el > 3) { sc -= 1; notes.push(T(`Tiene un ${el} % de elastano: se ajusta bien al principio, pero se dará de sí antes.`, `${el}% elastane: fits well at first but will stretch out sooner.`)); }
  if (type === 'vaquero' && (comp.algodon || 0) + (comp.algodon_org || 0) >= 98) notes.push(T('Vaquero casi 100 % algodón: el más duradero, se adapta a tu cuerpo con el uso.', 'Nearly 100% cotton denim: the most durable, it moulds to you over time.'));
  if ((type === 'jersey' || type === 'abrigo') && nat > 0 && nat < 30) { sc -= 1.5; notes.push(T(`Solo un ${nat} % de lana: es un reclamo, se comporta casi como una prenda sintética.`, `Only ${nat}% wool: it’s a marketing hook, it behaves almost like a synthetic.`)); }
  if ((type === 'jersey' || type === 'abrigo') && nat >= 70) notes.push(T('Más del 70 % de fibra animal: abrigará de verdad y durará años.', 'Over 70% animal fibre: genuinely warm and will last years.'));
  if (syn >= 50 && type !== 'abrigo') notes.push(T('Más de la mitad es sintético: no transpira y suele hacer bolitas o coger olor.', 'Over half synthetic: doesn’t breathe and tends to pill or hold odour.'));
  if (type === 'verano' && syn >= 30) { sc -= 1; notes.push(T('Para el calor, tanto sintético hará que pases calor.', 'For hot weather, this much synthetic will feel sweaty.')); }
  sc = Math.max(1, Math.min(10, Math.round(sc * 10) / 10));
  const v = sc >= 7.5 ? ['bien', T('De calidad: merece la pena y durará años', 'Quality: worth it and will last years')] : sc >= 5.5 ? ['medio', T('Correcta: aguantará varias temporadas si la cuidas', 'Decent: will last a few seasons with care')] : ['mal', T('Floja: probablemente te dure una temporada', 'Weak: probably lasts one season')];
  return { sc, v, notes, keys };
}
let comp = {}, type = 'jersey', busy = false, ocrW = null;
function guide() {
  const S = [[T('Invierno', 'Winter'), T('Lana merino, cachemir, alpaca, mohair, tweed, franela, pana y piel. En abrigos, busca al menos un 70 % de lana.', 'Merino, cashmere, alpaca, mohair, tweed, flannel, corduroy and leather. For coats, look for at least 70% wool.')],
    [T('Entretiempo', 'Transitional'), T('Algodón grueso, denim, punto de algodón o merino fino, lyocell y ante. Capas ligeras que se quitan y se ponen.', 'Heavy cotton, denim, cotton or fine merino knits, lyocell and suede. Light layers.')],
    [T('Verano', 'Summer'), T('Lino, algodón popelín o voile, seda, ramio, lyocell y viscosa de buena calidad. Huye del poliéster: no respira.', 'Linen, cotton poplin or voile, silk, ramie, lyocell and good viscose. Avoid polyester: it doesn’t breathe.')]];
  const P = [[T('Jerséis', 'Jumpers'), T('Cachemir, merino, alpaca o lana. Evita el acrílico y los jerséis con menos de un 30 % de lana.', 'Cashmere, merino, alpaca or wool. Avoid acrylic and anything under 30% wool.')],
    [T('Abrigos', 'Coats'), T('Lana o mezcla con 70 % o más de lana; forro de cupro o viscosa.', 'Wool or a blend with 70%+ wool; cupro or viscose lining.')],
    [T('Vaqueros', 'Jeans'), T('98-100 % algodón; como mucho un 2 % de elastano para que no se den de sí.', '98-100% cotton; at most 2% elastane so they don’t bag out.')],
    [T('Camisetas', 'T-shirts'), T('Algodón (mejor de fibra larga u orgánico), lyocell o modal.', 'Cotton (long-staple or organic), lyocell or modal.')],
    [T('Camisas y blusas', 'Shirts & blouses'), T('Algodón popelín u oxford, lino o seda.', 'Cotton poplin or oxford, linen or silk.')],
    [T('Vestidos', 'Dresses'), T('Seda, lino, algodón o viscosa de calidad (con buen peso, que no transparente).', 'Silk, linen, cotton or quality viscose (with weight, not see-through).')],
    [T('Pantalón de vestir', 'Tailored trousers'), T('Lana fría o mezcla de lana; en verano, lino o algodón.', 'Tropical wool or wool blend; linen or cotton in summer.')]];
  const tips = T('Truco en tienda: tira suavemente del tejido y suéltalo; si recupera la forma, es buena señal. Mira las costuras por dentro: rectas, apretadas y con margen de tela.', 'In-store tip: gently stretch the fabric and let go; if it springs back, good sign. Check inside seams: straight, tight and with seam allowance.');
  return `<h2 class="because" style="font-size:34px">${T('Guía de tejidos', 'Fabric guide')}</h2>
   <h3 class="msub">${T('Por temporada', 'By season')}</h3><div class="tgrid">${S.map(([a, b]) => `<div class="tcardg"><b>${a}</b><p>${b}</p></div>`).join('')}</div>
   <h3 class="msub" style="margin-top:22px">${T('Por prenda', 'By piece')}</h3><div class="tgrid">${P.map(([a, b]) => `<div class="tcardg"><b>${a}</b><p>${b}</p></div>`).join('')}</div>
   <p class="tipday" style="margin-top:18px">${tips}</p>`;
}
function scanner() {
  const r = judge(comp, type);
  return `<div class="panel scanbox"><h2 style="font-size:30px;margin:0 0 4px">${T('¿Merece la pena esta prenda?', 'Is this piece worth it?')}</h2>
   <p class="small">${T('Haz una foto a la etiqueta de composición (la de los porcentajes), elige qué prenda es y te digo si es de calidad.', 'Take a photo of the composition label (the one with percentages), pick the type and I’ll tell you if it’s quality.')}</p>
   <div class="chips" style="flex-wrap:wrap;overflow:visible">${Object.entries(TYPES).map(([k, v]) => `<button type="button" data-ttype="${k}" aria-pressed="${k === type}">${esc(en() ? v[1] : v[0])}</button>`).join('')}</div>
   <label class="btn" for="tagIn">${T('Foto de la etiqueta', 'Photo of the label')}</label><input id="tagIn" type="file" accept="image/*" hidden>
   <p class="status" id="tagSt">${busy ? T('Leyendo la etiqueta… (la primera vez tarda unos segundos)', 'Reading the label… (takes a few seconds the first time)') : ''}</p>
   <p class="small">${T('O escríbela tú, por ejemplo «80 % lana, 20 % poliamida»:', 'Or type it, e.g. “80% wool, 20% polyamide”:')}</p>
   <div class="addf"><input id="tagTxt" placeholder="${T('80 % lana, 20 % poliamida', '80% wool, 20% polyamide')}"><button type="button" class="sm" id="tagGo">${T('Analizar', 'Analyse')}</button></div>
   ${Object.keys(comp).length ? `<div class="tcomp">${Object.entries(comp).sort((a, b) => b[1] - a[1]).map(([k, n]) => { const f = FIB.find(x => x[0] === k); return `<span>${n} % ${esc(en() ? f[4] : f[3])}</span>`; }).join('')}</div>` : ''}
   ${r ? `<div class="tverd ${r.v[0]}"><div class="tsc">${r.sc}<small>/10</small></div><div><b>${esc(r.v[1])}</b>${r.notes.map(n => `<p>${esc(n)}</p>`).join('')}</div></div><div class="tfib">${r.keys.map(k => { const f = FIB.find(x => x[0] === k); return `<p><b>${esc(en() ? f[4] : f[3])}:</b> ${esc(en() ? f[6] : f[5])}</p>`; }).join('')}</div>` : (Object.keys(comp).length === 0 && document.getElementById('tagTxt') && document.getElementById('tagTxt').dataset.tried ? `<p class="small">${T('No he encontrado materiales con porcentaje. Prueba con una foto más cerca y con luz, o escríbelos.', 'No materials with percentages found. Try a closer, brighter photo, or type them.')}</p>` : '')}
  </div>`;
}
function render() { const box = $('#tejidosBox'); if (!box) return; box.innerHTML = scanner() + guide(); }
async function ocr(file) {
  if (!window.Tesseract) await new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  if (!ocrW) ocrW = await Tesseract.createWorker(['spa', 'eng', 'fra', 'ita']);
  const { data } = await ocrW.recognize(file); return data.text || '';
}
document.addEventListener('click', e => { const b = e.target.closest('[data-ttype],#tagGo'); if (!b) return; if (b.dataset.ttype) { type = b.dataset.ttype; render(); return; }
  const tx = $('#tagTxt').value; comp = parse(tx); render(); const el = $('#tagTxt'); if (el) { el.value = tx; el.dataset.tried = 1; } });
document.addEventListener('change', async e => { if (e.target.id !== 'tagIn') return; const f = e.target.files[0]; if (!f) return; busy = true; render();
  try { const txt = await ocr(f); comp = parse(txt); busy = false; render(); const el = $('#tagTxt'); if (el) { el.value = Object.entries(comp).map(([k, n]) => `${n} % ${(FIB.find(x => x[0] === k) || [])[3] || k}`).join(', ') || txt.slice(0, 120); el.dataset.tried = 1; } }
  catch (er) { busy = false; render(); $('#tagSt').textContent = T('No he podido leer la etiqueta en este móvil. Escríbela abajo.', 'Couldn’t read the label on this device. Type it below.'); } });
addEventListener('hashchange', () => { if (location.hash === '#tejidos') render(); });
document.addEventListener('click', e => { if (e.target.closest('[data-lang]')) setTimeout(render, 60); });
setTimeout(render, 800);
window.espejoTejidos = { parse, judge };

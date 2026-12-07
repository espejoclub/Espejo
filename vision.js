/* Espejo · reconocimiento de prendas GRATIS en el propio móvil (Google MediaPipe, sin servidores ni claves).
   1) separa la ropa del resto de la foto; 2) la divide en parte de arriba / abajo (o vestido) y calzado;
   3) recorta cada pieza con fondo transparente; 4) adivina el tipo con un clasificador de imágenes. */
const V = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
let ready = null;
function load() {
  return ready ||= (async () => {
    const m = await import(V + '/vision_bundle.mjs');
    const fs = await m.FilesetResolver.forVisionTasks(V + '/wasm');
    const seg = await m.ImageSegmenter.createFromOptions(fs, { baseOptions: { modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_multiclass_256x256/float32/latest/selfie_multiclass_256x256.tflite' }, runningMode: 'IMAGE', outputCategoryMask: true, outputConfidenceMasks: false });
    let cls = null;
    try { cls = await m.ImageClassifier.createFromOptions(fs, { baseOptions: { modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/image_classifier/efficientnet_lite0/float32/1/efficientnet_lite0.tflite' }, maxResults: 8, runningMode: 'IMAGE' }); } catch (e) {}
    return { seg, cls };
  })();
}
/* etiquetas del clasificador -> [categoría, nombre ES, nombre EN, femenino] */
const MAP = {
  'jersey': ['top', 'Camiseta', 'T-shirt', 1], 'sweatshirt': ['top', 'Sudadera', 'Sweatshirt', 1], 'cardigan': ['top', 'Cárdigan', 'Cardigan', 0], 'brassiere': ['top', 'Top', 'Top', 0], 'wool': ['top', 'Jersey de lana', 'Wool jumper', 0], 'velvet': ['top', 'Prenda de terciopelo', 'Velvet top', 1],
  'jean': ['bottom', 'Vaquero', 'Jeans', 0], 'denim': ['bottom', 'Vaquero', 'Jeans', 0], 'miniskirt': ['falda', 'Minifalda', 'Mini skirt', 1], 'hoopskirt': ['falda', 'Falda', 'Skirt', 1], 'overskirt': ['falda', 'Falda', 'Skirt', 1], 'sarong': ['falda', 'Falda pareo', 'Sarong skirt', 1],
  'trench coat': ['abrigo', 'Gabardina', 'Trench coat', 1], 'fur coat': ['abrigo', 'Abrigo de pelo', 'Fur coat', 0], 'lab coat': ['abrigo', 'Abrigo', 'Coat', 0], 'suit': ['abrigo', 'Blazer', 'Blazer', 0], 'poncho': ['abrigo', 'Poncho', 'Poncho', 0], 'cloak': ['abrigo', 'Capa', 'Cape', 1],
  'gown': ['vestido', 'Vestido largo', 'Long dress', 0], 'abaya': ['vestido', 'Vestido largo', 'Long dress', 0], 'kimono': ['abrigo', 'Kimono', 'Kimono', 0], 'pajama': ['top', 'Conjunto', 'Co-ord', 0], 'maillot': ['top', 'Body', 'Bodysuit', 0],
  'cowboy boot': ['calzado', 'Botas camperas', 'Cowboy boots', 1], 'sandal': ['calzado', 'Sandalias', 'Sandals', 1], 'loafer': ['calzado', 'Mocasines', 'Loafers', 0], 'running shoe': ['calzado', 'Zapatillas', 'Sneakers', 1], 'clog': ['calzado', 'Zuecos', 'Clogs', 0], 'sock': ['calzado', 'Botines', 'Ankle boots', 0],
  'purse': ['bolso', 'Bolso', 'Bag', 0], 'backpack': ['bolso', 'Mochila', 'Backpack', 1], 'mailbag': ['bolso', 'Bolso bandolera', 'Crossbody bag', 0], 'wallet': ['bolso', 'Cartera', 'Clutch', 1],
  'stole': ['accesorio', 'Pañuelo', 'Scarf', 0], 'feather boa': ['accesorio', 'Pañuelo', 'Scarf', 0], 'sunglasses': ['accesorio', 'Gafas de sol', 'Sunglasses', 1], 'sunglass': ['accesorio', 'Gafas de sol', 'Sunglasses', 1], 'cowboy hat': ['accesorio', 'Sombrero', 'Hat', 0], 'sombrero': ['accesorio', 'Sombrero', 'Hat', 0], 'necklace': ['accesorio', 'Collar', 'Necklace', 0]
};
const OK = { top: ['top'], bottom: ['bottom', 'falda'], dress: ['vestido'], feet: ['calzado'] };
const DEF = { top: ['top', 'Parte de arriba', 'Top', 1], bottom: ['bottom', 'Pantalón', 'Trousers', 0], dress: ['vestido', 'Vestido', 'Dress', 0], feet: ['calzado', 'Zapatos', 'Shoes', 0] };
function decode(blob) { return new Promise((res, rej) => { const u = URL.createObjectURL(blob), im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = u; }); }
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export async function analyze(blob, palette) {
  const { seg, cls } = await load();
  const im = await decode(blob), W0 = im.naturalWidth, H0 = im.naturalHeight, k = Math.min(1, 720 / Math.max(W0, H0)), W = Math.round(W0 * k), H = Math.round(H0 * k);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, W, H);
  const r = seg.segment(c); const cm = r.categoryMask, mw = cm.width, mh = cm.height, mk = cm.getAsUint8Array().slice(); r.close && r.close();
  const px = g.getImageData(0, 0, W, H).data, at = (x, y) => mk[Math.min(mh - 1, Math.floor(y * mh / H)) * mw + Math.min(mw - 1, Math.floor(x * mw / W))];
  /* 4 = ropa. Filas con ropa y su color medio */
  const rows = []; let y0 = -1, y1 = -1;
  for (let y = 0; y < H; y++) { let n = 0, s = [0, 0, 0]; for (let x = 0; x < W; x += 2) { if (at(x, y) === 4) { const i = (y * W + x) * 4; s[0] += px[i]; s[1] += px[i + 1]; s[2] += px[i + 2]; n++; } } rows.push(n > 3 ? { n, c: s.map(v => v / n) } : null); if (n > 3) { if (y0 < 0) y0 = y; y1 = y; } }
  if (y0 < 0 || y1 - y0 < H * .15) return [];
  const span = y1 - y0, band = (a, b) => { let n = 0, s = [0, 0, 0]; for (let y = a; y < b; y++) if (rows[y]) { n += rows[y].n; s = s.map((v, j) => v + rows[y].c[j] * rows[y].n); } return n ? s.map(v => v / n) : null; };
  /* busca el cambio de color más fuerte entre la cintura y la cadera: si lo hay, es parte de arriba + parte de abajo */
  let best = 0, cut = -1; const step = Math.max(2, Math.round(span * .03));
  for (let y = y0 + Math.round(span * .28); y < y0 + Math.round(span * .7); y += 2) { const a = band(y - step * 3, y), b = band(y, y + step * 3); if (a && b) { const d = dist(a, b); if (d > best) { best = d; cut = y; } } }
  /* calzado: la franja de abajo si cambia de color */
  let feet = -1; const fy = y0 + Math.round(span * .9), fa = band(fy - step * 3, fy), fb = band(fy, y1 + 1); if (fa && fb && dist(fa, fb) > 55) feet = fy;
  /* piernas: si en la parte baja la ropa forma dos columnas separadas, es un pantalón (aunque sea del mismo color que la parte de arriba) */
  const runs = y => { let r = 0, inn = false, gap = 0; for (let x = 0; x < W; x++) { const on = at(x, y) === 4; if (on && !inn) { if (r === 0 || gap > W * .015) r++; inn = true; } if (!on) { if (inn) gap = 0; inn = false; gap++; } } return r; };
  let legStart = -1, legRows = 0, tot = 0;
  for (let y = y0 + Math.round(span * .45); y <= y1 - Math.round(span * .05); y += 2) { tot++; if (runs(y) >= 2) { legRows++; if (legStart < 0) legStart = y; } }
  const legs = tot > 0 && legRows / tot > .45;
  let parts;
  if (best > 42) parts = [['top', y0, cut], ['bottom', cut, feet > 0 ? feet : y1 + 1]];
  else if (legs) { const c2 = Math.max(y0 + Math.round(span * .3), legStart - Math.round(span * .12)); parts = [['top', y0, c2], ['bottom', c2, feet > 0 ? feet : y1 + 1]]; }
  else parts = [['dress', y0, feet > 0 ? feet : y1 + 1]];
  if (feet > 0) parts.push(['feet', feet, Math.min(H, y1 + 1)]);
  const out = [];
  for (const [kind, a, b] of parts) {
    let x0 = W, x1 = 0, ya = H, yb = 0, n = 0; const cs = [0, 0, 0];
    for (let y = a; y < b; y++) for (let x = 0; x < W; x++) if (at(x, y) === 4) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < ya) ya = y; if (y > yb) yb = y; n++; const i = (y * W + x) * 4; cs[0] += px[i]; cs[1] += px[i + 1]; cs[2] += px[i + 2]; }
    if (n < W * H * .01) continue;
    const pad = 6, cx = Math.max(0, x0 - pad), cy = Math.max(0, ya - pad), cw = Math.min(W, x1 + pad) - cx, ch = Math.min(H, yb + pad) - cy;
    const o = document.createElement('canvas'); o.width = cw; o.height = ch; const og = o.getContext('2d'); og.drawImage(c, cx, cy, cw, ch, 0, 0, cw, ch);
    const od = og.getImageData(0, 0, cw, ch); for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) { const Y = y + cy; if (!(Y >= a && Y < b && at(x + cx, Y) === 4)) od.data[(y * cw + x) * 4 + 3] = 0; } og.putImageData(od, 0, 0);
    /* tipo de prenda */
    let info = DEF[kind];
    if (kind === 'bottom' && !legs) info = ['falda', 'Falda', 'Skirt', 1];
    if (cls) { try { const wc = document.createElement('canvas'); wc.width = cw; wc.height = ch; const wg = wc.getContext('2d'); wg.fillStyle = '#fff'; wg.fillRect(0, 0, cw, ch); wg.drawImage(o, 0, 0);
      const cats = cls.classify(wc).classifications[0].categories;
      for (const ct of cats) { const m = MAP[(ct.categoryName || '').toLowerCase()]; if (m && ct.score > .2 && OK[kind].includes(m[0])) { info = m; break; } } } catch (e) {} }
    const mean = cs.map(v => v / n); let ci = 0, cd = 1e9; (palette || []).forEach((h, i) => { if (i === 13) return; const p = [1, 3, 5].map(j => parseInt(h.slice(j, j + 2), 16)), d = dist(p, mean); if (d < cd) { cd = d; ci = i; } });
    const blob2 = await new Promise(res => o.toBlob(res, 'image/png'));
    out.push({ blob: blob2, cat: info[0], es: info[1], en: info[2], fem: info[3], color: ci });
  }
  return out;
}
export const warm = () => load().catch(() => {});
/* foto de revista: te deja sobre un fondo limpio (quita habitación, cama…) */
export async function lookbook(blob, bg = '#f1ece4') {
  const { seg } = await load();
  const im = await decode(blob), W0 = im.naturalWidth, H0 = im.naturalHeight, k = Math.min(1, 1100 / Math.max(W0, H0)), W = Math.round(W0 * k), H = Math.round(H0 * k);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.drawImage(im, 0, 0, W, H);
  const r = seg.segment(c); const cm = r.categoryMask, mw = cm.width, mh = cm.height, mk = cm.getAsUint8Array().slice(); r.close && r.close();
  /* máscara de persona (todo lo que no es fondo), suavizada */
  const m = document.createElement('canvas'); m.width = mw; m.height = mh; const mg = m.getContext('2d'), md = mg.createImageData(mw, mh); let n = 0;
  for (let i = 0; i < mw * mh; i++) { const on = mk[i] !== 0; md.data[i * 4 + 3] = on ? 255 : 0; if (on) n++; }
  if (n < mw * mh * .05) return null; mg.putImageData(md, 0, 0);
  const p = document.createElement('canvas'); p.width = W; p.height = H; const pg = p.getContext('2d');
  pg.filter = 'blur(1.2px)'; pg.drawImage(m, 0, 0, W, H); pg.filter = 'none'; pg.globalCompositeOperation = 'source-in'; pg.drawImage(c, 0, 0);
  const o = document.createElement('canvas'); o.width = W; o.height = H; const og = o.getContext('2d');
  const grd = og.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, bg); grd.addColorStop(1, '#e6ddd0'); og.fillStyle = grd; og.fillRect(0, 0, W, H);
  og.fillStyle = 'rgba(0,0,0,.08)'; og.beginPath(); og.ellipse(W / 2, H * .97, W * .28, H * .015, 0, 0, 7); og.fill();
  og.drawImage(p, 0, 0);
  return await new Promise(res => o.toBlob(res, 'image/jpeg', .9));
}
/* qué prenda es una foto (para «¿Has visto algo que te encanta?») */
export async function classify(blob) {
  const { cls } = await load(); if (!cls) return null;
  const im = await decode(blob); const c = document.createElement('canvas'); const k = Math.min(1, 512 / Math.max(im.naturalWidth, im.naturalHeight)); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  const cats = cls.classify(c).classifications[0].categories;
  for (const ct of cats) { const m = MAP[(ct.categoryName || '').toLowerCase()]; if (m && ct.score > .12) return { cat: m[0], es: m[1], en: m[2], fem: m[3], score: ct.score }; }
  return null;
}
/* ¿sale una persona en la foto? (cara, pelo o mucha piel). Sirve para no usar fotos con modelo en los outfits */
export async function personIn(blob) {
  const { seg } = await load(); const im = await decode(blob); const c = document.createElement('canvas'); const k = Math.min(1, 384 / Math.max(im.naturalWidth, im.naturalHeight));
  c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  const r = seg.segment(c); const m = r.categoryMask.getAsUint8Array(); const n = m.length; let hair = 0, body = 0, face = 0;
  for (let i = 0; i < n; i++) { const v = m[i]; if (v === 1) hair++; else if (v === 2) body++; else if (v === 3) face++; }
  r.close && r.close();
  const f = face / n, h = hair / n, b = body / n;
  return f > 0.004 || h > 0.012 || b > 0.07;
}

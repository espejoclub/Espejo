/* Espejo · lo social: amig@s, armario compartido y préstamos, gemel@s de estilo y «¿cuál me pongo?» */
const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const en = () => (localStorage.getItem('espejo_lang') || '"es"').includes('en'), T = (a, b) => en() ? b : a;
const sbx = () => window.espejoSB, uid = () => window.espejoUID;
const LS = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
const STY = { boho: 'Boho chic', quiet: 'Quiet luxury', western: 'Western', romantic: T('Romántico', 'Romantic'), paris: T('Parisino', 'Parisian'), riviera: T('Mediterráneo', 'Riviera'), minimal: T('Minimalista', 'Minimalist'), glam: T('Glam de noche', 'Evening glam'), tropical: T('Tropical colorido', 'Colourful tropical'), sporty: 'Sporty chic' };
const COL = ['#1e1e1e', '#f4f2ec', '#e9dfcc', '#d8c3a5', '#a87444', '#5c3d2e', '#8c8c8c', '#35507a', '#4a6a96', '#3e5a3f', '#b3261e', '#e3a5b4', '#5f1f2b', '#b8a07a'];
let me = null, friends = [], reqIn = [], reqOut = [], profiles = {}, twins = [];
/* fotos del dispositivo */
let dbp; const idb = () => dbp ||= new Promise((res, rej) => { const r = indexedDB.open('espejo', 1); r.onupgradeneeded = () => r.result.createObjectStore('fotos'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const getP = async k => { try { const d = await idb(); const v = await new Promise(r => { const q = d.transaction('fotos').objectStore('fotos').get(k); q.onsuccess = () => r(q.result); q.onerror = () => r(null); }); return !v ? null : v instanceof Blob ? v : v.buf ? new Blob([v.buf], { type: v.type || 'image/jpeg' }) : null; } catch (e) { return null; } };
const toast = m => { let el = $('#toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; document.body.appendChild(el); } el.textContent = m; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 2400); };
function myStyles() { const g = LS('espejo_gusto', {}), s = g.s || {}, mx = Math.max(1, ...Object.values(s).map(v => Math.abs(v))); const o = {}; Object.keys(s).forEach(k => { if (s[k] > 0) o[k] = +(s[k] / mx).toFixed(3); }); return o; }
const cos = (a, b) => { let d = 0, na = 0, nb = 0; Object.keys(STY).forEach(k => { const x = a[k] || 0, y = b[k] || 0; d += x * y; na += x * x; nb += y * y; }); return na && nb ? d / Math.sqrt(na * nb) : 0; };
const top3 = e => Object.entries(e || {}).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => STY[x[0]]).filter(Boolean).join(' · ');
async function load() {
  const sb = sbx(); if (!sb || !uid()) { render(); return; }
  const [p, a] = await Promise.all([sb.from('perfiles_publicos').select('*'), sb.from('amistades').select('*')]);
  profiles = {}; (p.data || []).forEach(x => profiles[x.user_id] = x); me = profiles[uid()] || null;
  const A = a.data || []; friends = A.filter(x => x.estado === 'aceptada').map(x => x.de === uid() ? x.para : x.de);
  reqIn = A.filter(x => x.estado === 'pendiente' && x.para === uid()); reqOut = A.filter(x => x.estado === 'pendiente' && x.de === uid());
  if (me) { const st = myStyles(); if (JSON.stringify(st) !== JSON.stringify(me.estilos)) { await sb.from('perfiles_publicos').update({ estilos: st, actualizado: new Date().toISOString() }).eq('user_id', uid()); me.estilos = st; } }
  const linked = new Set([uid(), ...friends, ...A.map(x => x.de), ...A.map(x => x.para)]);
  twins = me ? Object.values(profiles).filter(x => x.buscable && !linked.has(x.user_id)).map(x => [x, cos(me.estilos, x.estilos)]).filter(x => x[1] > .3).sort((a, b) => b[1] - a[1]).slice(0, 6) : [];
  render(); if (me && me.comparte_armario) syncCloset(false);
}
function render() { renderFriends(); renderFriendsCloset(); renderPolls(); }
/* ---------- amig@s (en Perfil) ---------- */
function renderFriends() {
  const box = $('#amigas'); if (!box) return;
  if (!uid()) { box.innerHTML = `<h3>${T('Amig@s', 'Friends')}</h3><p class="small">${T('Entra en tu cuenta (arriba) para añadir amig@s, compartir armario y votar outfits.', 'Log in (above) to add friends, share wardrobes and vote on outfits.')}</p>`; return; }
  if (!me) { box.innerHTML = `<h3>${T('Amig@s', 'Friends')}</h3><p class="small">${T('Elige tu nombre de usuario para que tus amig@s te encuentren.', 'Pick a username so your friends can find you.')}</p><form class="addf" id="soAlias"><input name="alias" required pattern="[a-z0-9_.]{3,20}" placeholder="${T('usuario (p. ej. isa.gomez)', 'username (e.g. isa.gomez)')}"><input name="nombre" maxlength="40" placeholder="${T('Tu nombre (opcional)', 'Your name (optional)')}"><button class="sm">${T('Crear', 'Create')}</button></form><p class="status" id="soSt"></p>`; return; }
  const nm = id => profiles[id] ? (profiles[id].nombre || '@' + profiles[id].alias) : '?';
  box.innerHTML = `<h3>${T('Amig@s', 'Friends')}</h3><p class="small">${T('Tu usuario', 'Your username')}: <b style="color:var(--ink)">@${esc(me.alias)}</b> · <a class="lnk" href="#" id="soInvite">${T('Invitar a una amiga', 'Invite a friend')}</a></p>
    <form class="addf" id="soAdd"><input name="alias" required placeholder="${T('@usuario de tu amiga', 'your friend’s @username')}"><button class="sm">${T('Añadir', 'Add')}</button></form><p class="status" id="soSt"></p>
    ${reqIn.length ? `<p class="small"><b>${T('Te quieren añadir', 'Friend requests')}</b></p>${reqIn.map(r => `<div class="sellrow"><span>${esc(nm(r.de))} <span class="small">@${esc((profiles[r.de] || {}).alias || '')}</span></span><span><button class="sm" data-soacc="${r.id}">${T('Aceptar', 'Accept')}</button> <button class="ol sm" data-sodel="${r.id}">${T('No', 'No')}</button></span></div>`).join('')}` : ''}
    ${friends.length ? `<p class="small" style="margin-top:12px"><b>${T('Tus amigas', 'Your friends')}</b></p>${friends.map(f => `<div class="sellrow"><span>${esc(nm(f))} <span class="small">· ${esc(top3((profiles[f] || {}).estilos) || '')}</span></span><span class="small">${(profiles[f] || {}).comparte_armario ? `<a class="lnk" href="#amigas-armario">${T('Ver su armario', 'See her wardrobe')}</a>` : T('No comparte armario', 'Not sharing wardrobe')}</span></div>`).join('')}` : `<p class="small">${T('Aún no tienes amig@s en Espejo.', 'No friends on Espejo yet.')}</p>`}
    ${reqOut.length ? `<p class="small">${T('Pendientes de aceptar', 'Waiting')}: ${reqOut.map(r => '@' + esc((profiles[r.para] || {}).alias || '')).join(', ')}</p>` : ''}
    <label class="small sotog"><input type="checkbox" id="soShare" ${me.comparte_armario ? 'checked' : ''}> ${T('Compartir mi armario con mis amig@s (para pedíroslo prestado)', 'Share my wardrobe with friends (so you can borrow)')}</label>
    <label class="small sotog"><input type="checkbox" id="soAvisos" ${me.avisos_prestamo !== false ? 'checked' : ''}> ${T('Avisarme por correo cuando me pidan algo prestado o me respondan', 'Email me when someone asks to borrow or answers me')}</label>
    <label class="small sotog"><input type="checkbox" id="soFind" ${me.buscable ? 'checked' : ''}> ${T('Aparecer como gemel@ de estilo para otras usuari@s (solo se ve tu usuario y tus estilos)', 'Show me as a style twin to others (only your username and styles)')}</label>
    <h3 style="margin-top:22px">${T('Gemel@s de estilo', 'Style twins')}</h3>
    ${twins.length ? twins.map(([p, s]) => `<div class="sellrow"><span><b>@${esc(p.alias)}</b> <span class="small">· ${Math.round(s * 100)}% ${T('parecida', 'match')} · ${esc(top3(p.estilos))}</span></span><button class="ol sm" data-soreq="${esc(p.alias)}">${T('Añadir', 'Add')}</button></div>`).join('') : `<p class="small">${T('Cuando más gente use Espejo, aquí verás a las chicas con un estilo como el tuyo.', 'As more people join, you’ll see girls with a style like yours here.')}</p>`}`;
}
async function addFriend(alias) {
  const sb = sbx(), a = alias.replace(/^@/, '').trim().toLowerCase(), st = $('#soSt'); const p = Object.values(profiles).find(x => x.alias === a);
  if (!p) { if (st) st.textContent = T('No encuentro a @', 'Can’t find @') + a; return; } if (p.user_id === uid()) return;
  const r = await sb.from('amistades').insert({ para: p.user_id }); if (st) st.textContent = r.error ? (/duplicate/.test(r.error.message) ? T('Ya se lo habías pedido.', 'Already requested.') : r.error.message) : T('Solicitud enviada a @', 'Request sent to @') + a; load();
}
/* ---------- armario compartido y préstamos ---------- */
async function syncCloset(force) {
  const sb = sbx(); if (!sb || !uid()) return; const closet = LS('espejo_armario', []), last = LS('espejo_sync_armario', {}); const now = {};
  const { data: rem } = await sb.from('prendas_compartidas').select('item_id'); const have = new Set((rem || []).map(x => x.item_id));
  for (const i of closet) {
    const sig = [i.nombre, i.categoria, i.color, i.marca, i.foto, i.imgUrl].join('|'); now[i.id] = sig; if (!force && last[i.id] === sig && have.has(i.id)) continue;
    let foto = i.imgUrl ? 'url:' + i.imgUrl : null;
    if (i.foto) { const b = await getP('p_' + i.id); if (b) { const path = `${uid()}/${i.id}.${b.type === 'image/png' ? 'png' : 'jpg'}`; const u = await sb.storage.from('compartidas').upload(path, b, { upsert: true, contentType: b.type || 'image/jpeg' }); if (!u.error) foto = path; } }
    await sb.from('prendas_compartidas').upsert({ item_id: i.id, nombre: i.nombre, categoria: i.categoria, color: i.color, marca: i.marca || null, foto, actualizado: new Date().toISOString() });
  }
  const gone = [...have].filter(id => !closet.some(i => i.id === id)); if (gone.length) await sb.from('prendas_compartidas').delete().in('item_id', gone);
  localStorage.setItem('espejo_sync_armario', JSON.stringify(now));
}

/* armario de una amiga: un carrusel deslizable por categoría */
let openF = null;
const CATN = { vestido: ['Vestidos', 'Dresses'], top: ['Punto y tops', 'Knitwear & tops'], bottom: ['Pantalones y vaqueros', 'Trousers & jeans'], falda: ['Faldas', 'Skirts'], chaqueta: ['Blazers y chaquetas', 'Blazers & jackets'], abrigo: ['Abrigos', 'Coats'], calzado: ['Zapatos', 'Shoes'], bolso: ['Bolsos', 'Bags'], accesorio: ['Accesorios', 'Accessories'] };
function friendView(f, its, nm) {
  const cats = Object.keys(CATN).filter(k => its.some(i => i.categoria === k)).sort((a, b) => CATN[a][en() ? 1 : 0].localeCompare(CATN[b][en() ? 1 : 0], en() ? 'en' : 'es')), other = its.filter(i => !CATN[i.categoria]);
  const card = i => `<div class="ccard hs"><div class="ph cut" data-sof="${esc(i.foto || '')}"><div class="tile" style="background:${COL[i.color] || '#a39181'}"><small>${esc(i.nombre)}</small></div></div>${i.marca ? `<span class="brand">${esc(i.marca)}</span>` : ''}<b style="font-weight:500">${esc(i.nombre)}</b><button type="button" class="del" data-borrow="${esc(f)}|${esc(i.item_id)}|${esc(i.nombre)}">${T('Pedir prestada', 'Ask to borrow')}</button></div>`;
  const row = (title, arr) => `<h4 class="hsh">${esc(title)} <span class="small">${arr.length}</span></h4><div class="hscroll">${arr.map(card).join('')}</div>`;
  return `<button type="button" class="lnkbtn" data-fopen="">← ${T('Todos los armarios', 'All wardrobes')}</button><h3 class="because">${T('El armario de', 'Wardrobe of')} ${esc(nm(f))}</h3>` + cats.map(k => row(CATN[k][en() ? 1 : 0], its.filter(i => i.categoria === k))).join('') + (other.length ? row(T('Otras', 'Other'), other) : '');
}
async function renderFriendsCloset() {
  const box = $('#amigasArmario'); if (!box) return; const sb = sbx();
  if (!uid()) { box.innerHTML = `<p class="small">${T('Entra en tu cuenta y añade amig@s en tu cuenta (botón de arriba) para ver sus armarios.', 'Log in and add friends in your account (top button) to see their wardrobes.')}</p>`; return; }
  const [{ data: items }, { data: loans }] = await Promise.all([sb.from('prendas_compartidas').select('*').neq('user_id', uid()), sb.from('prestamos').select('*').order('creado', { ascending: false })]);
  const nm = id => profiles[id] ? (profiles[id].nombre || '@' + profiles[id].alias) : '?', est = { pendiente: T('Pendiente', 'Pending'), aceptado: T('¡Te la presta!', 'Approved!'), rechazado: T('Esta vez no', 'Not this time'), devuelto: T('Devuelta', 'Returned') };
  const L = loans || [], toMe = L.filter(x => x.duena === uid()), mine = L.filter(x => x.pide === uid());
  const byF = {}; (items || []).forEach(i => (byF[i.user_id] = byF[i.user_id] || []).push(i));
  box.innerHTML = (toMe.length ? `<div class="panel"><h3>${T('Te piden prestado', 'Borrow requests')}</h3>${toMe.map(x => `<div class="sellrow"><span><b>${esc(nm(x.pide))}</b> · ${esc(x.item_nombre)} · ${esc(x.cuando || '')}<br><span class="small">${esc(x.mensaje || '')}</span></span><span><b class="small">${est[x.estado]}</b> ${x.estado === 'pendiente' ? `<button class="sm" data-loan="${x.id}|aceptado">${T('Sí', 'Yes')}</button> <button class="ol sm" data-loan="${x.id}|rechazado">${T('No', 'No')}</button>` : x.estado === 'aceptado' ? `<button class="ol sm" data-loan="${x.id}|devuelto">${T('Ya me la devolvió', 'Returned')}</button>` : ''}</span></div>`).join('')}</div>` : '')
    + (mine.length ? `<div class="panel"><h3>${T('Lo que has pedido', 'Your requests')}</h3>${mine.map(x => `<div class="sellrow"><span>${esc(x.item_nombre)} · ${esc(nm(x.duena))}</span><b class="small">${est[x.estado]}</b></div>`).join('')}</div>` : '')
    + (Object.keys(byF).length ? (openF && byF[openF] ? friendView(openF, byF[openF], nm) : `<div class="fcovers">${Object.entries(byF).map(([f, its]) => { const ph = its.filter(i => i.foto).slice(0, 4); return `<button type="button" class="fcover" data-fopen="${esc(f)}"><div class="fcimg">${(ph.length ? ph : its.slice(0, 4)).map(i => `<span class="ph cut" data-sof="${esc(i.foto || '')}"><span class="tile" style="background:${COL[i.color] || '#a39181'}"></span></span>`).join('')}</div><b>${esc(nm(f))}</b><span class="small">${its.length} ${T('prendas', 'pieces')} · ${T('Ver armario', 'See wardrobe')} →</span></button>`; }).join('')}</div>`) : `<p class="small">${friends.length ? T('Tus amig@s aún no comparten su armario. Diles que activen «Compartir mi armario» en su cuenta.', 'Your friends aren’t sharing yet. Ask them to turn on “Share my wardrobe” in their account.') : T('Añade amig@s en tu cuenta (botón de arriba) para ver sus armarios.', 'Add friends in your account (top button) to see their wardrobes.')}</p>`);
  box.querySelectorAll('[data-sof]').forEach(async el => { const f = el.dataset.sof; if (!f) return; let u = null; if (f.startsWith('url:')) u = f.slice(4); else { const { data } = await sb.storage.from('compartidas').createSignedUrl(f, 3600); u = data && data.signedUrl; } if (u) el.innerHTML = `<img src="${esc(u)}" alt="" referrerpolicy="no-referrer">`; });
}

/* avisos de préstamos dentro de la web: una barra arriba en todas las pestañas y un número en Armario */
async function loanCheck() {
  const sb = sbx(), bar = $('#loanBar'); if (!bar) return; if (!sb || !uid()) { bar.innerHTML = ''; bar.hidden = true; setBadge(0); return; }
  const { data } = await sb.from('prestamos').select('*').or(`duena.eq.${uid()},pide.eq.${uid()}`).order('creado', { ascending: false }).limit(30);
  const L = data || [], toMe = L.filter(x => x.duena === uid() && x.estado === 'pendiente'), news = L.filter(x => x.pide === uid() && x.visto_pide === false && ['aceptado', 'rechazado'].includes(x.estado));
  const nm = id => profiles[id] ? (profiles[id].nombre || '@' + profiles[id].alias) : T('Una amiga', 'A friend');
  const rows = toMe.map(x => `<div class="lbrow"><span>📩 <b>${esc(nm(x.pide))}</b> ${T('te pide prestado', 'wants to borrow')} <b>${esc(x.item_nombre)}</b>${x.cuando ? ' · ' + esc(x.cuando) : ''}</span><span class="lbact"><button type="button" class="sm" data-loan="${x.id}|aceptado">${T('Sí', 'Yes')}</button> <button type="button" class="ol sm" data-loan="${x.id}|rechazado">${T('No', 'No')}</button></span></div>`)
    .concat(news.map(x => `<div class="lbrow"><span>${x.estado === 'aceptado' ? '🎉 ' : ''}<b>${esc(nm(x.duena))}</b> ${x.estado === 'aceptado' ? T('te presta', 'is lending you') : T('no puede prestarte', 'can’t lend you')} <b>${esc(x.item_nombre)}</b></span><span class="lbact"><button type="button" class="ol sm" data-loanseen="${x.id}">${T('Vale', 'OK')}</button></span></div>`));
  bar.innerHTML = rows.join(''); bar.hidden = !rows.length; setBadge(toMe.length + news.length);
}
function setBadge(n) { const a = document.querySelector('nav a[data-tab="armario"]'); if (!a) return; let b = a.querySelector('.lbadge'); if (!n) { if (b) b.remove(); return; } if (!b) { b = document.createElement('span'); b.className = 'lbadge'; a.appendChild(b); } b.textContent = n; }
document.addEventListener('click', async e => { const b = e.target.closest('[data-loanseen]'); if (!b) return; await sbx().from('prestamos').update({ visto_pide: true }).eq('id', b.dataset.loanseen); loanCheck(); });
document.addEventListener('espejo-auth', () => setTimeout(loanCheck, 800));
document.addEventListener('visibilitychange', () => { if (!document.hidden) loanCheck(); });
setInterval(() => { if (!document.hidden) loanCheck(); }, 90000);
setTimeout(loanCheck, 2500);
/* ---------- ¿cuál me pongo? (en Mi espejo) ---------- */
let pollA = null, pollB = null;
const voter = () => { let v = localStorage.getItem('espejo_votante'); if (!v) { v = (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now()); localStorage.setItem('espejo_votante', v); } return v; };
const pub = p => sbx().storage.from('votos').getPublicUrl(p).data.publicUrl;
/* una opción puede ser una foto o un look guardado (collage con las prendas) */
/* mismo collage que en la web: cada prenda en su sitio fijo según su tipo, para que el look se vea igual */
const lookHTML = items => { const g = c => items.find(i => (c === 'bottom' ? ['bottom', 'falda'] : [c]).includes(i.cat)), dr = g('vestido'), tp = g('top'), bt = g('bottom'), co = g('abrigo') || g('chaqueta'), sh = g('calzado'), bg = g('bolso'), ac = g('accesorio'), S = [];
  if (dr) S.push([dr, 3, 4, 50, 92]); else { if (tp) S.push([tp, 3, 3, 50, 46]); if (bt) S.push([bt, 8, 47, 42, 51]); }
  if (co) { S.push([co, 56, 3, 41, 44]); if (bg) S.push([bg, 58, 49, 25, 24]); if (ac) S.push([ac, 84, 51, 14, 18]); } else { if (bg) S.push([bg, 58, 8, 36, 36]); if (ac) S.push([ac, 60, 47, 22, 20]); }
  if (sh) S.push([sh, 57, 73, 40, 24]);
  return `<div class="mlook">${S.map(([i, l, t, w, h]) => `<span class="mp" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%">${i.img ? `<img src="${esc(i.img)}" alt="" referrerpolicy="no-referrer">` : `<em style="background:${esc(i.color || '#a39181')}">${esc(i.nombre)}</em>`}</span>`).join('')}</div>`; };
const optHTML = f => { if (/^(look|outfit):/.test(String(f))) { try { return lookHTML(JSON.parse(String(f).replace(/^(look|outfit):/, ''))); } catch (e) { return ''; } } return `<img src="${esc(pub(f))}" alt="">`; };
const pickHTML = x => !x ? '' : x.look ? lookHTML(x.look) : `<img src="${URL.createObjectURL(x)}" alt="">`;
let pickFor = null;
async function renderPolls() {
  const box = $('#votarBox'); if (!box) return;
  if (!uid()) { box.innerHTML = `<h3>${T('¿Cuál me pongo?', 'Which one?')}</h3><p class="small">${T('Entra en tu cuenta para mandar dos opciones a tus amig@s y que voten en un minuto.', 'Log in to send two options to your friends to vote on.')}</p>`; return; }
  const { data } = await sbx().from('votaciones').select('*').order('creado', { ascending: false }).limit(5); const L = data || [];
  const res = await Promise.all(L.map(v => sbx().rpc('ver_votacion', { vid: v.id }).then(r => (r.data || [])[0] || {})));
  box.innerHTML = `<h3>${T('¿Cuál me pongo?', 'Which one?')}</h3><p class="small">${T('Sube dos fotos, manda el enlace a tus amig@s y votan sin necesidad de cuenta.', 'Upload two photos, send the link and friends vote, no account needed.')}</p>
    <div class="pollnew">${['A', 'B'].map(k => { const x = k === 'A' ? pollA : pollB; return `<div><label class="pollpick" for="poll${k}">${x ? pickHTML(x) : `<span>${k}</span>`}</label><input id="poll${k}" type="file" accept="image/*" hidden><div class="pollsrc"><label for="poll${k}" class="lnk small">${T('Subir foto', 'Upload photo')}</label> · <a href="#" class="lnk small" data-pollfav="${k}">${T('Elegir uno de tus outfits', 'Pick one of your outfits')}</a></div></div>`; }).join('')}</div>
    ${pickFor ? (() => { const L = (window.espejoFavLooks ? window.espejoFavLooks() : []); return `<div class="pollfavs"><p class="small">${T('Tus outfits (guardados y creados por ti) para la opción', 'Your outfits (saved and created) for option')} ${pickFor}:</p>${L.length ? `<div class="pollfavgrid">${L.map((l, i) => `<button type="button" data-pollfavpick="${i}">${lookHTML(l.items)}<span class="small">${esc(l.t)}</span></button>`).join('')}</div>` : `<p class="small">${T('Aún no tienes outfits guardados: dale al corazón a un outfit o crea uno en «Crea tu outfit».', 'No saved outfits yet: heart a outfit or build one in “Build a outfit”.')}</p>`}</div>`; })() : ''}
    <div class="addf"><input id="pollQ" maxlength="140" placeholder="${T('¿Para la cena de hoy?', 'For tonight’s dinner?')}"><button type="button" class="sm" id="pollGo" ${pollA && pollB ? '' : 'disabled'}>${T('Crear y compartir', 'Create & share')}</button></div>
    ${L.map((v, i) => { const r = res[i], a = +r.a || 0, b = +r.b || 0, tot = a + b, open = new Date(v.cierra) > new Date(); return `<div class="pollres"><div class="pollimgs"><div>${optHTML(v.foto_a)}<span>${tot ? Math.round(a / tot * 100) : 0}%</span></div><div>${optHTML(v.foto_b)}<span>${tot ? Math.round(b / tot * 100) : 0}%</span></div></div><p class="small">${esc(v.pregunta || '')} · ${tot} ${T('votos', 'votes')} · ${open ? T('abierta', 'open') : T('cerrada', 'closed')} ${open ? `· <a class="lnk" href="#" data-pollshare="${v.id}">${T('Compartir', 'Share')}</a>` : ''} · <a class="lnk" href="#" data-polldel="${v.id}">${T('Borrar', 'Delete')}</a></p></div>`; }).join('')}`;
}
async function shrinkB(f) { const u = URL.createObjectURL(f), im = await new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = u; }); const k = Math.min(1, 900 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return new Promise(r => c.toBlob(r, 'image/jpeg', .85)); }
async function sharePoll(id) { const url = location.origin + '/#voto=' + id, txt = T('¿Cuál me pongo? Vota aquí:', 'Which one should I wear? Vote here:'); if (navigator.share) { try { await navigator.share({ text: txt, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } } try { await navigator.clipboard.writeText(url); toast(T('Enlace copiado', 'Link copied')); } catch (e) { prompt('', url); } }
async function openVote(id) {
  const sb = sbx(); if (!sb) return; const { data } = await sb.rpc('ver_votacion', { vid: id }); const v = (data || [])[0]; let box = $('#voteBox'); if (!box) { box = document.createElement('div'); box.id = 'voteBox'; box.className = 'quiz votebox'; document.body.appendChild(box); } if (!v) { box.innerHTML = `<div class="qcard"><h2>${T('Esta votación ya no existe', 'This poll no longer exists')}</h2><div class="qnav"><button type="button" class="sm" data-vclose="1">${T('Cerrar', 'Close')}</button></div></div>`; box.hidden = false; return; }
  const done = localStorage.getItem('espejo_voto_' + id), open = new Date(v.cierra) > new Date(), tot = (+v.a) + (+v.b);
  box.innerHTML = `<div class="qcard"><p class="small">Espejo</p><h2>${esc(v.pregunta || T('¿Cuál me pongo?', 'Which one?'))}</h2><div class="pollimgs big"><button type="button" data-vote="${id}|a">${optHTML(v.foto_a)}${done || !open ? `<span>${tot ? Math.round(v.a / tot * 100) : 0}%</span>` : ''}</button><button type="button" data-vote="${id}|b">${optHTML(v.foto_b)}${done || !open ? `<span>${tot ? Math.round(v.b / tot * 100) : 0}%</span>` : ''}</button></div><p class="small" style="text-align:center">${!open ? T('Votación cerrada', 'Voting closed') : done ? T('¡Gracias por votar! Puedes cambiar tu voto.', 'Thanks for voting! You can change it.') : T('Toca la que más te guste', 'Tap your favourite')}</p><div class="qnav"><button type="button" class="ol sm" data-vclose="1">${T('Cerrar', 'Close')}</button><button type="button" class="sm" data-vclose="1" data-vhome="1">${T('Descubrir Espejo', 'Discover Espejo')}</button></div></div>`; box.hidden = false;
}
/* ---------- eventos ---------- */
document.addEventListener('click', e => { const b = e.target.closest('[data-vclose]'); if (!b) return; const box = $('#voteBox'); if (box) box.hidden = true; history.replaceState(null, '', b.dataset.vhome ? '#inicio' : location.pathname); if (b.dataset.vhome) dispatchEvent(new HashChangeEvent('hashchange')); });
document.addEventListener('submit', async e => {
  const f = e.target, sb = sbx(); if (!sb || !uid()) return;
  if (f.id === 'soAlias') { e.preventDefault(); const r = await sb.from('perfiles_publicos').insert({ alias: f.alias.value.trim().toLowerCase(), nombre: f.nombre.value.trim() || null, estilos: myStyles() }); $('#soSt').textContent = r.error ? (/duplicate|unique/.test(r.error.message) ? T('Ese nombre ya está cogido', 'That username is taken') : T('Usa 3-20 letras minúsculas, números, _ o .', 'Use 3-20 lowercase letters, numbers, _ or .')) : ''; load(); }
  if (f.id === 'soAdd') { e.preventDefault(); addFriend(f.alias.value); f.reset(); }
});
document.addEventListener('change', async e => {
  const sb = sbx(), el = e.target;
  if (el.id === 'soAvisos') { await sb.from('perfiles_publicos').update({ avisos_prestamo: el.checked }).eq('user_id', uid()); return; }
  if (el.id === 'soShare' || el.id === 'soFind') { const k = el.id === 'soShare' ? 'comparte_armario' : 'buscable'; await sb.from('perfiles_publicos').update({ [k]: el.checked }).eq('user_id', uid()); if (el.id === 'soShare' && el.checked) { toast(T('Compartiendo tu armario…', 'Sharing your wardrobe…')); await syncCloset(true); toast(T('Tus amig@s ya pueden ver tu armario', 'Your friends can now see your wardrobe')); } load(); }
  if (el.id === 'pollA' || el.id === 'pollB') { const f = el.files[0]; if (!f) return; const b = await shrinkB(f); if (el.id === 'pollA') pollA = b; else pollB = b; renderPolls(); }
});
document.addEventListener('click', async e => {
  const fo = e.target.closest('[data-fopen]'); if (fo) { openF = fo.dataset.fopen || null; renderFriendsCloset(); const bx = $('#amigasArmario'); if (bx) bx.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  const b = e.target.closest('[data-soacc],[data-sodel],[data-soreq],#soInvite,[data-borrow],[data-loan],#pollGo,[data-pollshare],[data-vote],[data-pollfav],[data-pollfavpick],[data-polldel]'); if (!b) return;
  if (b.dataset.polldel) { e.preventDefault(); if (!confirm(T('¿Borrar esta votación? Se borran también los votos y las fotos.', 'Delete this poll? Votes and photos will be deleted too.'))) return; const id = b.dataset.polldel; const { data: v } = await sb.from('votaciones').select('foto_a,foto_b').eq('id', id).maybeSingle(); const files = [v && v.foto_a, v && v.foto_b].filter(f => f && !/^(look|outfit):/.test(String(f))); if (files.length) await sb.storage.from('votos').remove(files); const del = await sb.from('votaciones').delete().eq('id', id).select(); if (del.error || !(del.data || []).length) { toast(T('No se ha podido borrar: ', 'Couldn’t delete: ') + (del.error ? del.error.message : T('vuelve a entrar en tu cuenta', 'log in again'))); return; } toast(T('Votación borrada', 'Poll deleted')); renderPolls(); return; }
  if (b.dataset.pollfav) { e.preventDefault(); pickFor = pickFor === b.dataset.pollfav ? null : b.dataset.pollfav; renderPolls(); return; }
  if (b.dataset.pollfavpick) { const l = window.espejoFavLooks()[+b.dataset.pollfavpick]; if (l) { if (pickFor === 'A') pollA = { look: l.items }; else pollB = { look: l.items }; } pickFor = null; renderPolls(); return; } const sb = sbx(); e.preventDefault();
  if (b.dataset.soacc) { await sb.from('amistades').update({ estado: 'aceptada' }).eq('id', b.dataset.soacc); load(); }
  if (b.dataset.sodel) { await sb.from('amistades').delete().eq('id', b.dataset.sodel); load(); }
  if (b.dataset.soreq) addFriend(b.dataset.soreq);
  if (b.id === 'soInvite') { const txt = T(`¡Únete a Espejo y añádeme! Soy @${me.alias}`, `Join Espejo and add me! I’m @${me.alias}`), url = location.origin; if (navigator.share) { try { await navigator.share({ text: txt, url }); } catch (er) {} } else { try { await navigator.clipboard.writeText(txt + ' ' + url); toast(T('Invitación copiada', 'Invite copied')); } catch (er) {} } }
  if (b.dataset.borrow) { const [duena, item, nombre] = b.dataset.borrow.split('|'), cuando = prompt(T('¿Para cuándo la necesitas?', 'When do you need it?'), T('Este sábado', 'This Saturday')); if (cuando == null) return; const r = await sb.from('prestamos').insert({ duena, item_id: item, item_nombre: nombre, cuando }); toast(r.error ? r.error.message : T('¡Pedido! Tu amig@ lo verá en su armario.', 'Requested! Your friend will see it.')); renderFriendsCloset(); }
  if (b.dataset.loan) { const [id, est] = b.dataset.loan.split('|'); await sb.from('prestamos').update({ estado: est }).eq('id', id); renderFriendsCloset(); loanCheck(); }
  if (b.id === 'pollGo') { b.disabled = true; b.textContent = T('Subiendo…', 'Uploading…'); const id0 = Date.now().toString(36);
    const up = async (x, k) => { if (x.look) return 'look:' + JSON.stringify(x.look); const path = `${uid()}/${id0}_${k}.jpg`; const u = await sb.storage.from('votos').upload(path, x, { contentType: 'image/jpeg' }); if (u.error) throw u.error; return path; };
    let pa, pb; try { [pa, pb] = await Promise.all([up(pollA, 'a'), up(pollB, 'b')]); } catch (er) { toast(er.message); renderPolls(); return; }
    const { data, error } = await sb.from('votaciones').insert({ pregunta: $('#pollQ').value.trim() || null, foto_a: pa, foto_b: pb }).select().single(); if (error) { toast(error.message); return; } pollA = pollB = null; await renderPolls(); sharePoll(data.id); }
  if (b.dataset.pollshare) sharePoll(b.dataset.pollshare);
  if (b.dataset.vote) { const [id, op] = b.dataset.vote.split('|'); await sb.rpc('votar', { vid: id, quien: voter(), op }); localStorage.setItem('espejo_voto_' + id, op); openVote(id); }
});
function checkHash() { const m = location.hash.match(/^#voto=([0-9a-f-]{36})/); if (m) { let n = 0; const go = () => sbx() ? openVote(m[1]) : (n++ < 60 && setTimeout(go, 250)); go(); } if (location.hash === '#amigas-armario' || location.hash === '#perfil' || location.hash === '#espejo' || location.hash === '#probador') load(); }
addEventListener('hashchange', checkHash); document.addEventListener('espejo-votar', load); document.addEventListener('espejo-auth', load); checkHash(); setTimeout(load, 1200);

/* Espejo · Digitaliza tu armario: Red Espejo (200 prendas por 40 €) + directorio de digitalizadoras por ciudad */
const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const en = () => (localStorage.getItem('espejo_lang') || '"es"').includes('en');
const T = (es, e) => en() ? e : es;
const sbx = () => window.espejoSB, uid = () => window.espejoUID;
let digis = [], resenas = [], mine = null, fCity = '', fMax = '';
const RED_PRICE = 40, RED_ITEMS = 200;
function stars(n) { const r = Math.round(n * 2) / 2; return '★'.repeat(Math.floor(r)) + (r % 1 ? '½' : '') + '☆'.repeat(5 - Math.ceil(r)); }
async function load() {
  const sb = sbx(); if (!sb) return;
  const [a, b] = await Promise.all([sb.from('digitalizadoras').select('*').order('red_espejo', { ascending: false }), sb.from('resenas').select('*')]);
  digis = a.data || []; resenas = b.data || []; mine = uid() ? digis.find(d => d.user_id === uid()) || null : null; render();
}
function contactLinks(c) {
  return String(c).split(/[,;\n]/).map(x => x.trim()).filter(Boolean).map(x => {
    if (/^@/.test(x)) return `<a class="lnk" href="https://instagram.com/${esc(x.slice(1))}" target="_blank" rel="noopener">${esc(x)}</a>`;
    if (/@/.test(x)) return `<a class="lnk" href="mailto:${esc(x)}">${esc(x)}</a>`;
    if (/^\+?[\d\s]{7,}$/.test(x)) return `<a class="lnk" href="https://wa.me/${esc(x.replace(/\D/g, ''))}" target="_blank" rel="noopener">WhatsApp ${esc(x)}</a>`;
    if (/^https?:/.test(x)) return `<a class="lnk" href="${esc(x)}" target="_blank" rel="noopener">${esc(x.replace(/^https?:\/\//, ''))}</a>`;
    return esc(x);
  }).join(' · ');
}
function card(d) {
  const rs = resenas.filter(r => r.digi_id === d.id), avg = rs.length ? rs.reduce((a, r) => a + r.nota, 0) / rs.length : 0, my = uid() && rs.find(r => r.user_id === uid());
  return `<div class="dgcard">${d.red_espejo ? `<span class="dgred">${T('Red Espejo', 'Espejo Network')}</span>` : ''}
    <h3>${esc(d.nombre)}</h3><p class="small">${esc(d.ciudad)} · ${esc(d.pais)}</p>
    <p><b>${d.red_espejo ? T(`${RED_PRICE} € · hasta ${RED_ITEMS} prendas`, `€${RED_PRICE} · up to ${RED_ITEMS} pieces`) : esc(d.precio_texto || T('Pide presupuesto', 'Ask for a quote'))}</b></p>
    ${d.servicios ? `<p class="small">${esc(d.servicios)}</p>` : ''}${d.bio ? `<p class="small" style="color:var(--ink)">${esc(d.bio)}</p>` : ''}
    <p class="small">${rs.length ? `<span class="dgstars">${stars(avg)}</span> ${avg.toFixed(1)} (${rs.length})` : T('Sin reseñas todavía', 'No reviews yet')}</p>
    <p class="small">${contactLinks(d.contacto)}</p>
    ${rs.filter(r => r.texto).slice(-2).map(r => `<p class="dgrev">“${esc(r.texto)}” <span class="dgstars">${stars(r.nota)}</span></p>`).join('')}
    ${uid() && d.user_id !== uid() ? (my ? `<p class="small">${T('Ya la has valorado', 'You reviewed this')}</p>` : `<details><summary class="small lnk">${T('Escribir reseña', 'Write a review')}</summary><form class="dgrevf" data-rev="${d.id}"><select name="nota">${[5, 4, 3, 2, 1].map(n => `<option value="${n}">${stars(n)}</option>`).join('')}</select><input name="texto" maxlength="500" placeholder="${T('¿Qué tal fue?', 'How did it go?')}"><button class="sm">${T('Publicar', 'Post')}</button></form></details>`) : ''}
  </div>`;
}
async function renderReqs() {
  const box = $('#dgReqs'); if (!box) return; const sb = sbx(); if (!sb || !uid()) { box.innerHTML = ''; return; }
  const { data } = await sb.from('solicitudes').select('*').order('creado', { ascending: false }); const L = data || [];
  const mineReq = L.filter(r => r.user_id === uid()), forMe = mine ? L.filter(r => r.user_id !== uid()) : [];
  const st = s => ({ pendiente: T('Pendiente', 'Pending'), aceptada: T('Aceptada', 'Accepted'), hecha: T('Hecha', 'Done'), cancelada: T('Cancelada', 'Cancelled') }[s] || s);
  box.innerHTML = (mineReq.length ? `<h3>${T('Tus citas', 'Your bookings')}</h3>${mineReq.map(r => `<div class="dgreq"><span>${esc(r.ciudad)} · ${r.prendas || '?'} ${T('prendas', 'pieces')} · ${esc(r.fechas || '')}</span><span><b>${st(r.estado)}</b>${r.digi_id ? ' · ' + esc((digis.find(d => d.id === r.digi_id) || {}).nombre || '') + ' — ' + contactLinks((digis.find(d => d.id === r.digi_id) || {}).contacto || '') : ''}${r.estado === 'pendiente' ? ` <button class="ol sm" data-dgcancel="${r.id}">${T('Cancelar', 'Cancel')}</button>` : ''}</span></div>`).join('')}` : '')
    + (forMe.length ? `<h3>${T('Solicitudes para ti', 'Requests for you')}</h3>${forMe.map(r => `<div class="dgreq"><span>${esc(r.ciudad)} · ${r.prendas || '?'} ${T('prendas', 'pieces')} · ${esc(r.fechas || '')}<br><span class="small">${esc(r.mensaje || '')}</span><br><span class="small">${contactLinks(r.contacto)}</span></span><span><b>${st(r.estado)}</b> ${!r.digi_id && r.estado === 'pendiente' ? `<button class="sm" data-dgtake="${r.id}">${T('Me la quedo', 'Take it')}</button>` : r.digi_id === (mine && mine.id) && r.estado === 'aceptada' ? `<button class="ol sm" data-dgdone="${r.id}">${T('Marcar hecha', 'Mark done')}</button>` : ''}</span></div>`).join('')}` : '');
}
function render() {
  const sec = $('#t-digitalizar'); if (!sec) return;
  const L = digis.filter(d => (!fCity || d.ciudad.toLowerCase().includes(fCity.toLowerCase())) && (!fMax || (d.red_espejo ? RED_PRICE <= +fMax : (!d.precio_eur || d.precio_eur <= +fMax))));
  const del = $('#dgDel'); if (del) del.hidden = !mine;
  $('#dgList').innerHTML = L.length ? L.map(card).join('') : `<p class="small">${fCity ? T(`Todavía no hay nadie en ${esc(fCity)}. ¡Pide cita a la Red Espejo y buscamos a alguien, o apúntate tú!`, `Nobody in ${esc(fCity)} yet. Book the Espejo Network and we’ll find someone, or join yourself!`) : T('Todavía no hay digitalizadoras. ¡Sé la primera!', 'No digitisers yet. Be the first!')}</p>`;
  const login = !uid(); document.querySelectorAll('.dgneedlogin').forEach(e => e.hidden = !login); document.querySelectorAll('.dgform').forEach(f => f.hidden = login);
  const jf = $('#dgJoin'); if (jf && mine && !jf.dataset.filled) { jf.dataset.filled = 1; ['nombre', 'ciudad', 'pais', 'precio_texto', 'servicios', 'contacto', 'bio'].forEach(k => { if (jf[k]) jf[k].value = mine[k] || ''; }); jf.red_espejo.checked = mine.red_espejo; jf.querySelector('button').textContent = T('Actualizar mi ficha', 'Update my profile'); }
  renderReqs();
}
document.addEventListener('submit', async e => {
  const f = e.target, sb = sbx(); if (!f.matches('#dgBook,#dgJoin,.dgrevf')) return; e.preventDefault(); if (!sb || !uid()) return;
  const st = f.querySelector('.status') || $('#dgSt');
  if (f.id === 'dgBook') {
    const r = await sb.from('solicitudes').insert({ ciudad: f.ciudad.value.trim(), prendas: +f.prendas.value || null, fechas: f.fechas.value.trim(), contacto: f.contacto.value.trim(), mensaje: f.mensaje.value.trim() });
    st.textContent = r.error ? T('No se ha podido enviar: ', 'Couldn’t send: ') + r.error.message : T('¡Cita pedida! Una digitalizadora de tu ciudad te escribirá para cerrar el día.', 'Booked! A digitiser in your city will contact you to set the date.'); if (!r.error) f.reset(); renderReqs();
  } else if (f.id === 'dgJoin') {
    const red = f.red_espejo.checked, row = { nombre: f.nombre.value.trim(), ciudad: f.ciudad.value.trim(), pais: f.pais.value.trim() || 'ES', red_espejo: red, precio_texto: red ? null : f.precio_texto.value.trim(), precio_eur: red ? RED_PRICE : (parseFloat(f.precio_texto.value.replace(',', '.')) || null), servicios: f.servicios.value.trim(), contacto: f.contacto.value.trim(), bio: f.bio.value.trim() };
    const r = mine ? await sb.from('digitalizadoras').update(row).eq('id', mine.id) : await sb.from('digitalizadoras').insert(row);
    st.textContent = r.error ? T('No se ha podido guardar: ', 'Couldn’t save: ') + r.error.message : T('¡Listo! Ya apareces en el directorio.', 'Done! You’re now in the directory.'); load();
  } else {
    const r = await sb.from('resenas').insert({ digi_id: f.dataset.rev, nota: +f.nota.value, texto: f.texto.value.trim() }); if (r.error) alert(r.error.message); load();
  }
});
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-dgtake],[data-dgdone],[data-dgcancel],#dgDel'); if (!b) return; const sb = sbx(); if (!sb) return;
  if (b.dataset.dgtake) await sb.from('solicitudes').update({ digi_id: mine.id, estado: 'aceptada' }).eq('id', b.dataset.dgtake);
  if (b.dataset.dgdone) await sb.from('solicitudes').update({ estado: 'hecha' }).eq('id', b.dataset.dgdone);
  if (b.dataset.dgcancel) await sb.from('solicitudes').update({ estado: 'cancelada' }).eq('id', b.dataset.dgcancel);
  if (b.id === 'dgDel' && mine) { if (!b.dataset.armed) { b.dataset.armed = 1; b.textContent = T('¿Seguro?', 'Sure?'); return; } await sb.from('digitalizadoras').delete().eq('id', mine.id); location.reload(); return; }
  renderReqs();
});
document.addEventListener('input', e => { if (e.target.id === 'dgCity') { fCity = e.target.value.trim(); render(); } if (e.target.id === 'dgMax') { fMax = e.target.value; render(); } if (e.target.name === 'red_espejo') { $('#dgPrice').hidden = e.target.checked; } });
document.addEventListener('change', e => { if (e.target.name === 'red_espejo') $('#dgPrice').hidden = e.target.checked; });
document.addEventListener('espejo-auth', load);
addEventListener('hashchange', () => { if (location.hash === '#digitalizar') load(); });
setTimeout(load, 1500);

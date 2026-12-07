/* Espejo · cuentas y copia en la nube (Supabase). Sin cuenta, todo sigue funcionando solo en el dispositivo. */
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const sb = window.espejoSB = createClient('https://tkehibbffgjazoegwuoz.supabase.co', 'sb_publishable_5Q6ClI-hlSY7SPGqmZj0XQ_94rPVbJf');
const KEYS = ['espejo_borradas','espejo_gusto','espejo_nogusta','espejo_favprecio','espejo_looksfav','espejo_looksno','espejo_vistos','espejo_armario','espejo_diario','espejo_favs','espejo_insp','espejo_paleta','espejo_perfil','espejo_cc','espejo_lang'];
const en = () => (localStorage.getItem('espejo_lang') || '"es"').includes('en');
const T = k => ({
  h: en() ? 'Your account' : 'Tu cuenta',
  p: en() ? 'Create an account to keep your wardrobe, diary, inspiration and photos safe and see them on any device.' : 'Crea una cuenta para guardar tu armario, tu diario, tu inspiración y tus fotos, y verlos en cualquier móvil u ordenador.',
  mail: 'Email', pass: en() ? 'Password (min. 6)' : 'Contraseña (mín. 6)',
  in: en() ? 'Log in' : 'Entrar', up: en() ? 'Create account' : 'Crear cuenta', out: en() ? 'Log out' : 'Cerrar sesión',
  as: en() ? 'Signed in as' : 'Has entrado como', sync: en() ? 'Saving to your account…' : 'Guardando en tu cuenta…',
  ok: en() ? 'Everything is saved in your account.' : 'Todo guardado en tu cuenta.',
  conf: en() ? 'Check your email and tap the link to confirm your account, then log in here.' : 'Revisa tu email y toca el enlace para confirmar la cuenta. Después entra aquí.',
  err: en() ? 'Something went wrong: ' : 'Algo ha fallado: ', wait: en() ? 'One moment…' : 'Un momento…',
  priv: en() ? 'Your data and photos are private: only you can see them.' : 'Tus datos y fotos son privados: solo tú puedes verlos.'
})[k];
const $ = s => document.querySelector(s);
/* fotos del dispositivo */
let dbp; const idb = () => dbp ||= new Promise((res, rej) => { const r = indexedDB.open('espejo', 1); r.onupgradeneeded = () => r.result.createObjectStore('fotos'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const tx = async (m, f) => { const d = await idb(); return new Promise((res, rej) => { const t = d.transaction('fotos', m), q = f(t.objectStore('fotos')); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); };
const toBlob = v => !v ? null : v instanceof Blob ? v : v.buf ? new Blob([v.buf], { type: v.type || 'image/jpeg' }) : null;
const localKeys = () => tx('readonly', s => s.getAllKeys()), getP = async k => toBlob(await tx('readonly', s => s.get(k))), putP = async (k, b) => { const buf = await b.arrayBuffer(); return tx('readwrite', s => s.put({ buf, type: b.type || 'image/jpeg' }, k)); };
const snap = () => { const o = {}; KEYS.forEach(k => { const v = localStorage.getItem(k); if (v != null) o[k] = v; }); return o; };
/* cada dato lleva la hora de su último cambio: entre dispositivos gana el cambio más reciente, nunca se pisa con algo antiguo */
const OWNER = 'espejo_owner', KEEP = ['espejo_lang', 'espejo_cc'];
/* al cambiar de cuenta en el mismo dispositivo, se vacía lo local: cada cuenta solo ve lo suyo */
async function wipeLocal() { KEYS.filter(k => !KEEP.includes(k)).forEach(k => localStorage.removeItem(k)); localStorage.removeItem('espejo_ts'); Object.keys(localStorage).filter(k => k.startsWith('espejo_sync_')).forEach(k => localStorage.removeItem(k)); try { await tx('readwrite', s => s.clear()); } catch (e) {} }
const TS = 'espejo_ts', getTs = () => { try { return JSON.parse(localStorage.getItem(TS)) || {}; } catch (e) { return {}; } };
let user = null, busy = false, prev = null, remoteFotos = null;
function status(m) { const e = $('#accSt'); if (e) e.textContent = m || ''; }
function stamp() { const now = snap(), ts = getTs(), t = Date.now(); if (prev) KEYS.forEach(k => { if (now[k] !== prev[k]) ts[k] = t; }); prev = now; localStorage.setItem(TS, JSON.stringify(ts)); return { now, ts }; }
async function syncPhotos() {
  let changed = false;
  const { data: rem, error } = await sb.storage.from('fotos').list(user.id, { limit: 1000 });
  if (error) throw error;
  const gone = JSON.parse(localStorage.getItem('espejo_borradas') || '[]');
  const remote = new Set((rem || []).filter(f => f.id).map(f => f.name)), local = new Set(await localKeys());
  const del = gone.filter(k => remote.has(k)); if (del.length) { await sb.storage.from('fotos').remove(del.map(k => `${user.id}/${k}`)); del.forEach(k => remote.delete(k)); }
  gone.forEach(k => remote.delete(k));
  for (const k of local) if (!remote.has(k)) { const b = await getP(k); if (b) { const r = await sb.storage.from('fotos').upload(`${user.id}/${k}`, b, { upsert: true, contentType: 'image/jpeg' }); if (r.error) throw r.error; } }
  for (const n of remote) if (!local.has(n)) { const { data } = await sb.storage.from('fotos').download(`${user.id}/${n}`); if (data) { await putP(n, data); changed = true; } }
  return changed;
}
async function sync() {
  if (!user || busy) return; busy = true;
  try {
    const { now, ts } = stamp();
    const { data, error } = await sb.from('espejo_datos').select('datos').eq('user_id', user.id).maybeSingle();
    if (error) throw error;
    const rem = (data && data.datos) || {}, rv = rem.v || {}, rts = rem.ts || {};
    /* datos antiguos (sin horas): se suman a lo local la primera vez */
    if (!rem.v) Object.keys(rem).forEach(k => { if (KEYS.includes(k) && typeof rem[k] === 'string') { rv[k] = rem[k]; rts[k] = 0; } });
    let pulled = false; const out = {}, outTs = {};
    for (const k of KEYS) {
      const lt = ts[k] || 0, rt = rts[k] ?? -1;
      if (rv[k] != null && (now[k] == null || rt > lt)) { if (now[k] !== rv[k]) { localStorage.setItem(k, rv[k]); pulled = true; } out[k] = rv[k]; outTs[k] = rt; }
      else if (now[k] != null) { out[k] = now[k]; outTs[k] = lt; }
    }
    if (pulled) { const t2 = getTs(); Object.assign(t2, outTs); localStorage.setItem(TS, JSON.stringify(t2)); prev = snap(); }
    if (JSON.stringify(out) !== JSON.stringify(rv) || JSON.stringify(outTs) !== JSON.stringify(rts)) {
      const r = await sb.from('espejo_datos').upsert({ user_id: user.id, datos: { v: out, ts: outTs }, actualizado: new Date().toISOString() }); if (r.error) throw r.error; }
    const got = await syncPhotos();
    status(T('ok'));
    if ((pulled || got) && !document.querySelector('input:focus,select:focus')) location.reload();
  } catch (e) { status(T('err') + (e.message || e)); }
  busy = false;
}
/* Google Lens con la foto: se sube a tu carpeta privada y se crea un enlace que caduca en 10 minutos */
window.espejoLens = async blob => {
  if (!user) return null;
  const dir = `${user.id}/lens`, name = `${dir}/${Date.now()}.${blob.type === 'image/png' ? 'png' : 'jpg'}`;
  try { const { data: old } = await sb.storage.from('fotos').list(dir, { limit: 100 }); if (old && old.length) await sb.storage.from('fotos').remove(old.filter(f => f.id).map(f => `${dir}/${f.name}`)); } catch (e) {}
  const up = await sb.storage.from('fotos').upload(name, blob, { upsert: true, contentType: blob.type || 'image/jpeg' }); if (up.error) return null;
  const { data } = await sb.storage.from('fotos').createSignedUrl(name, 600); return data && data.signedUrl;
};
function render() {
  const box = $('#cuenta'); if (!box) return;
  box.innerHTML = user
    ? `<h3>${T('h')}</h3><p class="small">${T('as')} <b style="color:var(--ink)">${user.email}</b></p><p class="status" id="accSt"></p><button type="button" class="ol sm" id="accOut">${T('out')}</button>`
    : `<h3>${T('h')}</h3><p class="small">${T('p')}</p><form id="accForm" class="addf"><input id="accMail" type="email" autocomplete="email" placeholder="${T('mail')}" aria-label="${T('mail')}" required><input id="accPass" type="password" autocomplete="current-password" minlength="6" placeholder="${T('pass')}" aria-label="${T('pass')}" required><button type="submit" class="sm" data-m="in">${T('in')}</button><button type="submit" class="ol sm" data-m="up">${T('up')}</button></form><p class="status" id="accSt"></p><p class="small">${T('priv')}</p>`;
  const f = $('#accForm');
  if (f) f.addEventListener('submit', async e => {
    e.preventDefault(); const mode = (e.submitter && e.submitter.dataset.m) || 'in', email = $('#accMail').value.trim(), password = $('#accPass').value; status(T('wait'));
    const r = mode === 'up' ? await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + '/#perfil' } }) : await sb.auth.signInWithPassword({ email, password });
    if (r.error) return status(T('err') + r.error.message);
    if (mode === 'up' && !r.data.session) status(T('conf'));
  });
  const o = $('#accOut'); if (o) o.addEventListener('click', async () => { status(T('wait')); await sync(); await wipeLocal(); localStorage.removeItem(OWNER); localStorage.setItem('espejo_noquiz', '1'); await sb.auth.signOut(); location.reload(); });
}
sb.auth.onAuthStateChange((ev, session) => {
  const was = user && user.id; user = session ? session.user : null; window.espejoUser = !!user; window.espejoUID = user ? user.id : null; document.dispatchEvent(new Event('espejo-auth')); render();
  if (user && was !== user.id) setTimeout(async () => {
    localStorage.removeItem('espejo_noquiz');
    const owner = localStorage.getItem(OWNER);
    if (owner && owner !== user.id) { await wipeLocal(); localStorage.setItem(OWNER, user.id); prev = snap(); await sync(); location.reload(); return; }
    if (!owner) localStorage.setItem(OWNER, user.id); /* lo que había sin cuenta pasa a esta cuenta */
    await sync();
  }, 0);
});
document.addEventListener('click', e => { if (e.target.closest('[data-lang]')) setTimeout(render, 50); });
prev = snap();
setInterval(() => { if (user) sync(); else stamp(); }, 8000);
document.addEventListener('visibilitychange', () => { if (user) sync(); });
render();

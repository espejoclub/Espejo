/* Espejo · cuentas y copia en la nube (Supabase). Sin cuenta, todo sigue funcionando solo en el dispositivo. */
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const sb = createClient('https://tkehibbffgjazoegwuoz.supabase.co', 'sb_publishable_5Q6ClI-hlSY7SPGqmZj0XQ_94rPVbJf');
const KEYS = ['espejo_armario','espejo_diario','espejo_favs','espejo_insp','espejo_paleta','espejo_perfil','espejo_cc','espejo_lang'];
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
const localKeys = () => tx('readonly', s => s.getAllKeys()), getP = k => tx('readonly', s => s.get(k)), putP = (k, b) => tx('readwrite', s => s.put(b, k));
const snap = () => { const o = {}; KEYS.forEach(k => { const v = localStorage.getItem(k); if (v != null) o[k] = v; }); return o; };
let user = null, last = '', busy = false;
function status(m) { const e = $('#accSt'); if (e) e.textContent = m || ''; }
async function syncPhotos() {
  const { data: rem } = await sb.storage.from('fotos').list(user.id, { limit: 1000 });
  const remote = new Set((rem || []).map(f => f.name)), local = new Set(await localKeys());
  for (const k of local) if (!remote.has(k)) { const b = await getP(k); if (b) await sb.storage.from('fotos').upload(`${user.id}/${k}`, b, { upsert: true, contentType: 'image/jpeg' }); }
  for (const n of remote) if (!local.has(n)) { const { data } = await sb.storage.from('fotos').download(`${user.id}/${n}`); if (data) await putP(n, data); }
}
async function push(force) {
  if (!user || busy) return; const s = JSON.stringify(snap()); if (!force && s === last) return;
  busy = true; status(T('sync'));
  try { const { error } = await sb.from('espejo_datos').upsert({ user_id: user.id, datos: JSON.parse(s), actualizado: new Date().toISOString() }); if (error) throw error; last = s; await syncPhotos(); status(T('ok')); }
  catch (e) { status(T('err') + (e.message || e)); } busy = false;
}
async function firstSync() {
  const { data, error } = await sb.from('espejo_datos').select('datos').eq('user_id', user.id).maybeSingle();
  if (error) { status(T('err') + error.message); return; }
  const mark = 'espejo_sync_' + user.id;
  if (data && data.datos && Object.keys(data.datos).length && !localStorage.getItem(mark)) {
    /* primera vez en este dispositivo: trae lo de la cuenta y suma lo que hubiera aquí */
    const loc = snap(), rem = data.datos;
    for (const k of KEYS) {
      if (rem[k] == null) continue;
      if (loc[k] == null) { localStorage.setItem(k, rem[k]); continue; }
      try { const a = JSON.parse(rem[k]), b = JSON.parse(loc[k]);
        if (Array.isArray(a) && Array.isArray(b)) { const ids = new Set(a.map(x => x && x.id || JSON.stringify(x))); localStorage.setItem(k, JSON.stringify(a.concat(b.filter(x => !ids.has(x && x.id || JSON.stringify(x)))))); }
        else if (a && b && typeof a === 'object' && !Array.isArray(a)) localStorage.setItem(k, JSON.stringify(Object.assign({}, b, a)));
        else localStorage.setItem(k, rem[k]);
      } catch (e) { localStorage.setItem(k, rem[k]); }
    }
    await syncPhotos(); localStorage.setItem(mark, '1'); await push(true); location.reload(); return;
  }
  localStorage.setItem(mark, '1'); await push(true);
}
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
  const o = $('#accOut'); if (o) o.addEventListener('click', async () => { await push(true); await sb.auth.signOut(); });
}
sb.auth.onAuthStateChange((ev, session) => {
  const was = user && user.id; user = session ? session.user : null; render();
  if (user && was !== user.id) setTimeout(firstSync, 0);
});
document.addEventListener('click', e => { if (e.target.closest('[data-lang]')) setTimeout(render, 50); });
setInterval(() => push(false), 15000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') push(false); });
render();

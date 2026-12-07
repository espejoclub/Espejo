// Espejo · correos: semanal (10 prendas que completan tu armario) y mensual (tu Wrapped del mes). Envío con Brevo (gratis hasta 300/día).
import { createClient } from "npm:@supabase/supabase-js@2";
const URL_WEB = "https://espejo-dri.pages.dev";
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const BREVO = Deno.env.get("BREVO_KEY") || "", FROM = Deno.env.get("REMITENTE") || "";
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const STY: Record<string, { n: string; kw: RegExp; br: RegExp }> = {
  boho: { n: "Boho chic", kw: /ganchillo|crochet|fleco|fringe|ante|suede|volante|ruffl|paisley|bordad|lino|linen|maxi/i, br: /ulla johnson|zimmermann|farm rio|isabel marant|agua by|cult gaia|mara hoffman|rococo|loveshack|rachel comey/i },
  quiet: { n: "Quiet luxury", kw: /cachemir|cashmere|lana|wool|sastr|tailor|pinzas|camel|abrigo|coat|merino/i, br: /vince|frame|by malene|reiss|la doublej|bassike|ba&sh|iro|the kooples|claudie/i },
  western: { n: "Western", kw: /camper|cowboy|western|ante|suede|fleco|vaquero|denim|botas|boot/i, br: /isabel marant|ganni|agolde|staud|levi/i },
  romantic: { n: "Romántico", kw: /encaje|lace|lazo|bow|volante|perla|flor|floral|tul|organza/i, br: /self-portrait|loveshack|for love|zimmermann|ulla johnson|kika vargas|erdem/i },
  paris: { n: "Parisino", kw: /gabardina|trench|recto|camisa|jersey|punto|knit|bailarina|midi|rayas|blazer/i, br: /ba&sh|claudie|iro|the kooples|jacquemus|frame|mother|reformation/i },
  riviera: { n: "Mediterráneo", kw: /lino|linen|algod|cotton|popel|kaft|rayas|sandal|rafia/i, br: /jacquemus|zimmermann|agua by|faithfull|cult gaia|farm rio/i },
  minimal: { n: "Minimalista", kw: /liso|crep|punto|knit|recto|slip|negro|black|blanco|white/i, br: /vince|bassike|dion lee|frame|by malene|common hours|christopher esber/i },
  glam: { n: "Glam de noche", kw: /lentejuela|sequin|sat[eé]n|satin|terciopelo|velvet|metal|crystal|seda|silk/i, br: /self-portrait|staud|herv[eé] l[eé]ger|ronny kobo|mugler|christian cowan|halston|magda butrym/i },
  tropical: { n: "Tropical colorido", kw: /estampad|print|tropical|flor|color|multi|rafia/i, br: /farm rio|agua by|silvia tcherassi|patbo|kika vargas|no pise|andr[eé]s ot[aá]lora/i },
  sporty: { n: "Sporty chic", kw: /sudadera|sweatshirt|ch[aá]ndal|baggy|tank|zapatilla|sneaker|jogger/i, br: /sporty & rich|gcds|agolde|ganni|coperni|perfect moment/i },
};
/* zonas del catálogo: eu (Europa), us (EE. UU. y Puerto Rico), uk (Reino Unido), int (resto del mundo) */
const EUZ = new Set("ES PT FR IT DE NL BE LU IE AT DK SE FI PL CZ SK HU RO BG GR HR SI EE LV LT CY MT CH NO AD".split(" "));
const zoneOf = (cc: string) => (EUZ.has(cc) ? "eu" : cc === "US" || cc === "PR" ? "us" : cc === "GB" ? "uk" : "int");
/* precio real de la tienda en la zona de la usuaria (sin convertir); si la prenda no está rebajada o no se envía allí, no hay precio */
const lp = (p: any, z: string) => (p.precios ? p.precios[z] || (z === "eu" ? p.precios.es : null) || (z === "uk" ? p.precios.int : null) : null);
const COLN = ["negro", "blanco", "crema", "beige", "camel", "marrón", "gris", "azul", "denim", "verde", "rojo", "rosa", "burdeos", "estampado"];
const COLH = ["#1e1e1e", "#f4f2ec", "#e9dfcc", "#d8c3a5", "#a87444", "#5c3d2e", "#8c8c8c", "#35507a", "#4a6a96", "#3e5a3f", "#b3261e", "#e3a5b4", "#5f1f2b", "#b8a07a"];
const P = (v: unknown, d: unknown) => { try { return v == null ? d : JSON.parse(String(v)); } catch { return d; } };
const fixCat = (p: any) => (p.categoria === "bottom" && /falda|skirt/i.test(p.nombre + " " + (p.nombreEn || "")) ? { ...p, categoria: "falda" } : p);
const disc = (p: any) => +(String(p.descuento || "").match(/\d+/)?.[0] || 0);
/* las fotos de las tiendas se sirven a través de un proxy gratuito que las convierte a JPG: así se ven en Gmail, Outlook y Hotmail */
const mailImg = (u: string) => "https://images.weserv.nl/?url=" + encodeURIComponent(String(u).replace(/^https?:\/\//, "")) + "&w=500&h=600&fit=contain&cbg=white&output=jpg";
const buy = (p: any) => (p.linkVerificado && p.link ? p.link : "https://www.google.com/search?q=" + encodeURIComponent(p.q || p.marca + " " + (p.nombreEn || p.nombre)));
function wrap(title: string, inner: string, token: string, tipo: string) {
  return `<!doctype html><html><body style="margin:0;background:#f4efe7;font-family:Helvetica,Arial,sans-serif;color:#1c1b19"><table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
  <table width="600" style="max-width:600px;width:100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:10px 0 4px;font-family:Georgia,serif;font-style:italic;font-size:46px;letter-spacing:1px">Espejo</td></tr>
  <tr><td align="center" style="font-size:11px;letter-spacing:4px;color:#6b6259;padding-bottom:22px">${esc(title.toUpperCase())}</td></tr>${inner}
  <tr><td align="center" style="padding:28px 0 6px"><a href="${URL_WEB}" style="background:#1c1b19;color:#fff;text-decoration:none;padding:14px 26px;font-size:12px;letter-spacing:3px">ABRIR ESPEJO</a></td></tr>
  <tr><td align="center" style="font-size:11px;color:#8a8178;padding:22px 0">Recibes este correo porque lo activaste en Espejo · <a style="color:#8a8178" href="${Deno.env.get("SUPABASE_URL")}/functions/v1/correos?baja=${token}&tipo=${tipo}">Darme de baja</a></td></tr></table></td></tr></table></body></html>`;
}
async function semanal(user: any, datos: any, cat: any[]) {
  const v = datos.v || datos, cc = P(v.espejo_cc, "ES"), reg = zoneOf(cc), gusto = P(v.espejo_gusto, {}), closet = P(v.espejo_armario, []), nog = new Set(P(v.espejo_nogusta, [])), perf = P(v.espejo_perfil, {});
  const s = gusto.s || {}, top = Object.entries(s).filter(([, w]: any) => w > 0).sort((a: any, b: any) => b[1] - a[1]).slice(0, 3).map(([k]) => k);
  const pool = cat.map(fixCat).map((p) => { const l = lp(p, reg); return l ? { ...p, precio: l.precio, precioAntes: l.antes || p.precioAntes, precioEUR: l.eur || p.precioEUR, link: l.link || p.link, linkVerificado: l.link ? true : p.linkVerificado } : p; }).filter((p) => (p.precios ? !!lp(p, reg) : (p.region === reg || p.region === "g" || (reg === "eu" && p.region === "uk"))) && p.img && !nog.has(p.id));
  const score = (p: any) => { const t = p.nombre + " " + (p.nombreEn || "") + " " + (p.q || ""); let x = disc(p) / 100; top.forEach((k, i) => { const st = STY[k]; if (st && (st.kw.test(t) || st.br.test(p.marca || ""))) x += 3 - i; }); const mx = Number(perf.max?.[p.categoria]) || Number(perf.maxAll) || 0; if (mx > 0 && p.precioEUR > mx) x -= 5; return x; };
  const want: Record<string, number> = { top: 6, bottom: 4, falda: 1, vestido: 3, abrigo: 2, calzado: 3, bolso: 2, accesorio: 2 };
  const have: Record<string, number> = {}; closet.forEach((i: any) => (have[i.categoria] = (have[i.categoria] || 0) + 1));
  const gaps = Object.keys(want).map((k) => [k, Math.max(0, want[k] - (have[k] || 0)) / want[k]] as [string, number]).sort((a, b) => b[1] - a[1]);
  /* favoritos que han bajado de precio desde que les diste al corazón */
  const favs = new Set(P(v.espejo_favs, [])), favPrecio = P(v.espejo_favprecio, {}) as Record<string, number>;
  const drops = pool.filter((p) => favs.has(p.id) && p.img && Number(favPrecio[p.id]) > 0 && Number(p.precioEUR) > 0 && Number(p.precioEUR) < Number(favPrecio[p.id]) - 0.5).sort((a, b) => (favPrecio[b.id] - b.precioEUR) - (favPrecio[a.id] - a.precioEUR)).slice(0, 6);
  const out: any[] = []; let round = 0;
  while (out.length < 10 && round < 6) { for (const [k, g] of gaps) { if (out.length >= 10) break; if (round > 0 && g === 0 && round < 3) continue; const best = pool.filter((p) => p.categoria === k && !out.includes(p) && !drops.includes(p)).sort((a, b) => score(b) - score(a))[0]; if (best) out.push(best); } round++; }
  if (!out.length && !drops.length) return null;
  const NOM: Record<string, string> = { top: "partes de arriba", bottom: "pantalones", falda: "faldas", vestido: "vestidos", abrigo: "abrigos", calzado: "calzado", bolso: "bolsos", accesorio: "accesorios" };
  const falta = gaps.filter(([, g]) => g > 0).slice(0, 3).map(([k]) => NOM[k]).join(", ");
  const rows = []; for (let i = 0; i < out.length; i += 2) rows.push(out.slice(i, i + 2));
  const card = (p: any) => `<td width="50%" valign="top" style="padding:8px"><a href="${esc(buy(p))}" style="text-decoration:none;color:#1c1b19"><div style="background:#fff;padding:10px;text-align:center"><img src="${esc(mailImg(p.img))}" width="250" style="width:100%;max-width:250px;height:300px;object-fit:contain;display:block;margin:0 auto" alt=""></div><div style="font-size:10px;letter-spacing:2px;color:#6b6259;padding-top:8px">${esc((p.marca || "").toUpperCase())}</div><div style="font-family:Georgia,serif;font-size:17px;padding:4px 0">${esc(p.nombre)}</div><div style="font-size:14px"><s style="color:#8a8178">${esc(p.precioAntes || "")}</s> <b style="color:#9e2a22">${esc(p.precio || "")}</b> ${p.descuento ? `<span style="font-size:11px;background:#9e2a22;color:#fff;padding:2px 5px">${esc(String(p.descuento).split(" ")[0])}</span>` : ""}</div></a></td>`;
  const dcard = (p: any) => `<td width="50%" valign="top" style="padding:8px"><a href="${esc(buy(p))}" style="text-decoration:none;color:#1c1b19"><div style="background:#fff;padding:10px;text-align:center;border:2px solid #9e2a22"><img src="${esc(mailImg(p.img))}" width="250" style="width:100%;max-width:250px;height:300px;object-fit:contain;display:block;margin:0 auto" alt=""></div><div style="font-size:10px;letter-spacing:2px;color:#6b6259;padding-top:8px">${esc((p.marca || "").toUpperCase())}</div><div style="font-family:Georgia,serif;font-size:17px;padding:4px 0">${esc(p.nombre)}</div><div style="font-size:14px"><b style="color:#9e2a22">${esc(p.precio || "")}</b> <span style="font-size:11px;background:#9e2a22;color:#fff;padding:2px 5px">HA BAJADO ${Math.round(favPrecio[p.id] - p.precioEUR)} €</span></div><div style="font-size:12px;color:#8a8178;padding-top:3px">Cuando le diste al corazón costaba unos ${Math.round(favPrecio[p.id])} €</div></a></td>`;
  const drows = []; for (let i = 0; i < drops.length; i += 2) drows.push(drops.slice(i, i + 2));
  const dropHtml = drops.length ? `<tr><td style="font-family:Georgia,serif;font-size:28px;text-align:center;padding:0 10px 6px;color:#9e2a22">${drops.length === 1 ? "Uno de tus favoritos ha bajado de precio" : drops.length + " de tus favoritos han bajado de precio"}</td></tr>
   <tr><td style="font-size:14px;line-height:1.6;text-align:center;color:#4a443e;padding:0 20px 14px">Te gustaron y ahora están más baratos. Corre, que las tallas vuelan.</td></tr>
   <tr><td><table width="100%" cellpadding="0" cellspacing="0">${drows.map((r) => `<tr>${r.map(dcard).join("")}${r.length < 2 ? "<td></td>" : ""}</tr>`).join("")}</table></td></tr><tr><td style="height:30px"></td></tr>` : "";
  const inner = dropHtml + (out.length ? `<tr><td style="font-family:Georgia,serif;font-size:30px;text-align:center;padding:0 10px 8px">Las ${out.length} piezas que completan tu armario</td></tr>
   <tr><td style="font-size:14px;line-height:1.6;text-align:center;color:#4a443e;padding:0 20px 18px">${top.length ? `Elegidas para tu estilo (${top.map((k) => STY[k]?.n).join(", ")}). ` : ""}${falta ? `A tu armario le faltan sobre todo ${falta}: con estas piezas tendrás muchos más outfits.` : "Piezas de calidad rebajadas que suman a lo que ya tienes."}</td></tr>
   <tr><td><table width="100%" cellpadding="0" cellspacing="0">${rows.map((r) => `<tr>${r.map(card).join("")}${r.length < 2 ? "<td></td>" : ""}</tr>`).join("")}</table></td></tr>` : "");
  return { subject: drops.length ? (drops.length === 1 ? "Uno de tus favoritos ha bajado de precio ✦ Espejo" : `${drops.length} de tus favoritos han bajado de precio ✦ Espejo`) : "Tus 10 piezas de la semana ✦ Espejo", html: wrap("Tu armario de la semana", inner, "", "semanal") };
}
function mensual(datos: any, actual = false) {
  const v = datos.v || datos, diary = P(v.espejo_diario, {}), closet = P(v.espejo_armario, []);
  const d = new Date(); d.setUTCDate(1); if (!actual) d.setUTCMonth(d.getUTCMonth() - 1); const m = d.toISOString().slice(0, 7);
  const MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"][d.getUTCMonth()];
  const days = Object.keys(diary).filter((k) => k.startsWith(m) && ((diary[k].items || []).length || diary[k].foto)).sort(); if (!days.length) return null;
  const cnt: Record<string, number> = {}, cc: Record<string, number> = {}; days.forEach((k) => (diary[k].items || []).forEach((id: string) => { cnt[id] = (cnt[id] || 0) + 1; const it = closet.find((i: any) => i.id === id); if (it) cc[it.color] = (cc[it.color] || 0) + 1; }));
  const mvpId = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0], mvp = closet.find((i: any) => i.id === mvpId), tc = Object.keys(cc).sort((a, b) => cc[+b] - cc[+a])[0];
  let best = 0, run = 0, prev = ""; days.forEach((k) => { run = prev && (Date.parse(k) - Date.parse(prev)) / 864e5 === 1 ? run + 1 : 1; best = Math.max(best, run); prev = k; });
  const colN = tc != null ? COLN[+tc] : "—", colH = tc != null ? COLH[+tc] : "#a39181";
  const stat = (lab: string, val: string, extra = "") => `<tr><td align="center" style="padding:18px 0;border-top:1px solid rgba(243,234,223,.2)"><div style="font-size:11px;letter-spacing:4px;color:#b8925a">${lab}</div><div style="font-family:Georgia,serif;font-style:italic;font-size:54px;color:#f3eadf;padding-top:6px">${extra}${esc(val)}</div></td></tr>`;
  const inner = `<tr><td style="background:#3b2418;padding:34px 24px"><table width="100%" cellpadding="0" cellspacing="0">
    <tr><td align="center" style="font-size:11px;letter-spacing:5px;color:#b8925a">ESPEJO WRAPPED</td></tr>
    <tr><td align="center" style="font-family:Georgia,serif;font-style:italic;font-size:64px;color:#f3eadf;padding:8px 0 18px">Tu ${MES}</td></tr>
    ${stat("OUTFITS", String(days.length))}${stat("TU COLOR", colN, `<span style="display:inline-block;width:30px;height:40px;border-radius:50%;background:${colH};vertical-align:middle;margin-right:12px;border:1px solid #f3eadf"></span>`)}${stat("TU PRENDA MVP", mvp ? mvp.nombre : "—")}${stat("MEJOR RACHA", `${best} días`)}
  </table></td></tr><tr><td style="font-size:14px;text-align:center;color:#4a443e;padding:18px 20px 0">Abre Espejo para ver tu portada del mes y compartir tu Wrapped en stories.</td></tr>`;
  return { subject: `Tu ${MES} en Espejo ✦ Wrapped`, html: wrap("Tu mes", inner, "", "mensual") };
}
async function send(to: string, mail: { subject: string; html: string }, token: string, tipo: string) {
  const html = mail.html.replace("baja=&tipo=" + tipo, `baja=${token}&tipo=${tipo}`);
  const r = await fetch("https://api.brevo.com/v3/smtp/email", { method: "POST", headers: { "api-key": BREVO, "content-type": "application/json" }, body: JSON.stringify({ sender: { name: "Espejo", email: FROM }, to: [{ email: to }], subject: mail.subject, htmlContent: html }) });
  return r.ok ? "" : await r.text();
}
const CORS = { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, x-client-info, apikey, content-type" };
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  const u = new URL(req.url);
  const baja = u.searchParams.get("baja");
  if (baja) { const tipo = u.searchParams.get("tipo") === "mensual" ? "mensual" : "semanal"; await sb.from("correos").update({ [tipo]: false }).eq("token", baja);
    return new Response(`<html><body style="font-family:Georgia,serif;background:#f4efe7;text-align:center;padding:60px"><h1 style="font-style:italic">Espejo</h1><p>Listo: ya no recibirás el correo ${tipo}. Puedes volver a activarlo en tu perfil.</p></body></html>`, { headers: { "content-type": "text/html; charset=utf-8" } }); }
  if (!BREVO || !FROM) return new Response(JSON.stringify(["Falta configurar BREVO_KEY y REMITENTE"]), { status: 500, headers: { ...CORS, "content-type": "application/json" } });
  let modo = u.searchParams.get("modo") || "", soloUser: string | null = null;
  const { data: sec } = await sb.rpc("cron_secret");
  /* aviso por correo de préstamos: alguien te pide una prenda, o te responden */
  const pid = u.searchParams.get("prestamo");
  if (pid) {
    if (!sec || req.headers.get("x-cron") !== sec) return new Response("no", { status: 401 });
    const { data: L } = await sb.from("prestamos").select("*").eq("id", pid).maybeSingle(); if (!L) return new Response("sin préstamo");
    const resp = u.searchParams.get("resp") === "1", to = resp ? L.pide : L.duena, from = resp ? L.duena : L.pide;
    const { data: pf } = await sb.from("perfiles_publicos").select("user_id,nombre,alias,avisos_prestamo").in("user_id", [to, from]);
    const meP = (pf || []).find((x: any) => x.user_id === to), otP = (pf || []).find((x: any) => x.user_id === from);
    if (meP && meP.avisos_prestamo === false) return new Response("avisos desactivados");
    const { data: au } = await sb.auth.admin.getUserById(to); const email = au?.user?.email; if (!email) return new Response("sin email");
    const quien = otP ? (otP.nombre || "@" + otP.alias) : "Una amiga";
    const txt = resp ? (L.estado === "aceptado" ? `¡${esc(quien)} te presta «${esc(L.item_nombre)}»!` : `${esc(quien)} no puede prestarte «${esc(L.item_nombre)}» esta vez.`) : `${esc(quien)} te pide prestado «${esc(L.item_nombre)}»`;
    const inner = `<tr><td style="font-family:Georgia,serif;font-size:28px;text-align:center;padding:0 10px 12px">${txt}</td></tr>` + (!resp ? `<tr><td style="font-size:15px;line-height:1.6;text-align:center;color:#4a443e;padding:0 20px">${L.cuando ? "Para: <b>" + esc(L.cuando) + "</b><br>" : ""}${L.mensaje ? "«" + esc(L.mensaje) + "»<br>" : ""}Entra en Espejo para decirle que sí o que no.</td></tr>` : "");
    const html = wrap(resp ? "Préstamos" : "Te piden prestado", inner, "", "prestamo").replace(/<tr><td align="center" style="font-size:11px;color:#8a8178;padding:22px 0">.*?<\/td><\/tr>/s, `<tr><td align="center" style="font-size:11px;color:#8a8178;padding:22px 0">Puedes desactivar estos avisos en tu cuenta de Espejo, en Amig@s.</td></tr>`).replace(`href="${URL_WEB}"`, `href="${URL_WEB}/#amigas-armario"`);
    const err = BREVO && FROM ? await send(email, { subject: resp ? (L.estado === "aceptado" ? `${quien} te presta «${L.item_nombre}» ✦ Espejo` : `Respuesta a tu préstamo ✦ Espejo`) : `${quien} te pide prestado algo ✦ Espejo`, html }, "", "prestamo") : "sin brevo";
    return new Response(err || "enviado");
  }
  if (!sec || req.headers.get("x-cron") !== sec) {
    /* prueba: la propia usuaria, con su sesión, se manda el correo a sí misma */
    const jwt = (req.headers.get("authorization") || "").replace(/^Bearer /, ""); const { data: who } = await sb.auth.getUser(jwt); if (!who?.user) return new Response("no", { status: 401, headers: CORS }); soloUser = who.user.id;
  }
  const cat = (await (await fetch(URL_WEB + "/data/catalog.json", { cache: "no-store" })).json()).prendas || [];
  let q = sb.from("correos").select("*"); if (soloUser) q = q.eq("user_id", soloUser); else q = q.eq(modo === "mensual" ? "mensual" : "semanal", true);
  const { data: prefs } = await q; const res: string[] = [];
  for (const p of prefs || []) {
    const { data: d } = await sb.from("espejo_datos").select("datos").eq("user_id", p.user_id).maybeSingle(); const { data: au } = await sb.auth.admin.getUserById(p.user_id); const email = au?.user?.email; if (!email) continue;
    for (const tipo of soloUser ? ["semanal", "mensual"] : [modo === "mensual" ? "mensual" : "semanal"]) {
      const mail = tipo === "semanal" ? await semanal(au.user, d?.datos || {}, cat) : mensual(d?.datos || {}, !!soloUser); if (!mail) { res.push(`${tipo}: sin datos`); continue; }
      const err = await send(email, mail, p.token, tipo); res.push(err ? `${tipo}: ${err}` : `${tipo}: enviado`);
      if (!err && !soloUser) await sb.from("correos").update({ [tipo === "semanal" ? "ultimo_semanal" : "ultimo_mensual"]: new Date().toISOString() }).eq("user_id", p.user_id);
    }
  }
  return new Response(JSON.stringify(res), { headers: { ...CORS, "content-type": "application/json" } });
});

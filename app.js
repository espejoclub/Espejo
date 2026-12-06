/* Espejo · web estática: catálogo, looks por reglas, favoritos y perfil guardados en el navegador */
(function(){
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const okUrl=u=>/^https:\/\//i.test(String(u||''))?String(u):'';
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------- textos ---------- */
const TX={
es:{nav_looks:'Looks',nav_sale:'Rebajas',nav_favs:'Favoritos',nav_profile:'Mi perfil',country:'País',ann:'Prendas de diseñador rebajadas, elegidas para tu estilo',hero_h:'Looks creados para ti',hero_p:'Piezas de diseñador rebajadas en boutiques y tiendas que envían a tu país, combinadas en looks listos para comprar.',see_looks:'Ver looks',see_sale:'Ver rebajas',moments_h:'Looks para cada momento',shuffle:'Otras combinaciones',sale_h:'Rebajas de diseñador',sale_note:'Boutiques y tiendas de tu zona primero. Los precios y tallas pueden cambiar: compruébalos siempre en la tienda.',show_all:'Ver también lo que no encaja',favs_h:'Tus favoritos',perf_h:'Tu talla y tu presupuesto',perf_p:'Se guarda solo en este móvil u ordenador. Así solo verás prendas que te sirvan.',size_clothes:'Talla de ropa',size_jeans:'Talla de vaquero',size_shoes:'Número de calzado',max_p:'Precio máximo por prenda, en euros (vacío = sin límite)',save:'Guardar',footer:'Espejo · tu estilo, prendas de calidad y las mejores rebajas en un solo sitio',disclosure:'Algunos enlaces pueden ser de afiliado: si compras, Espejo puede recibir una pequeña comisión sin coste para ti.',
cat_abrigo:'Abrigos',cat_top:'Punto y tops',cat_bottom:'Pantalones',cat_vestido:'Vestidos',cat_calzado:'Calzado',cat_bolso:'Bolsos',cat_accesorio:'Accesorios',all:'Todo',max_top:'Partes de arriba',not_set:'Sin indicar',no_limit:'Sin límite',
occ_todo:'Todos',occ_cena:'Cena',occ_oficina:'Oficina',occ_finde:'Fin de semana',occ_evento:'Evento',
over_max:'Supera tu máximo',size_ok:'Tu talla ({0}) disponible',no_size:'Sin tu talla',size_unk:'Talla sin confirmar',buy:'Comprar',boutique:'Boutique',other_zone:'No envía a tu zona',fav_add:'Guardar en favoritos',
n_products:'{0} productos',n_hidden:'· {0} ocultas por talla, precio o zona',n_items:'{0} prendas',empty_sale:'No hay rebajas que encajen ahora mismo. Prueba a quitar filtros en «Mi perfil».',empty_favs:'Pulsa el corazón de una prenda para guardarla aquí.',few:'Todavía no hay prendas suficientes en tu zona para montar looks. Vuelve pronto: el catálogo se actualiza cada semana.',saved_ok:'Guardado. Ya solo ves lo que encaja contigo.',approx:'≈ {0} €',updated:'Actualizado el {0}',
lk_titles:{cena:['Cena con brillo','Velada en tonos profundos','Mesa para dos'],oficina:['Pulida de lunes a viernes','Reunión importante','Oficina sin esfuerzo'],finde:['Fin de semana sin prisas','Brunch y paseo','Domingo bonito'],evento:['Invitada perfecta','Noche de celebración','Todas las miradas'],todo:['Look protagonista','Elegancia fácil','Para destacar']},
lk_dress:'El {0} de {1} es la pieza protagonista: no necesita mucho más.',lk_set:'Combina {0} con {1} para una base equilibrada.',lk_add:'Suma {0} para rematar el look.',lk_tip:{cena:'Lleva el pelo recogido y una joya dorada para que el tejido brille.',oficina:'Mete la parte de arriba por dentro y elige un bolso estructurado.',finde:'Remanga las mangas y apuesta por calzado cómodo con carácter.',evento:'Elige un labio intenso y deja que el vestido hable.',todo:'Mantén los accesorios en la misma gama de color para un acabado limpio.'}},
en:{nav_looks:'Looks',nav_sale:'Sale',nav_favs:'Favourites',nav_profile:'My profile',country:'Country',ann:'Designer pieces on sale, picked for your style',hero_h:'Looks made for you',hero_p:'Designer pieces on sale at boutiques and stores that ship to your country, styled into ready-to-shop looks.',see_looks:'See looks',see_sale:'See the sale',moments_h:'Looks for every moment',shuffle:'More combinations',sale_h:'Designer sale',sale_note:'Boutiques and stores in your region first. Prices and sizes may change: always check at the store.',show_all:'Also show what doesn’t fit',favs_h:'Your favourites',perf_h:'Your size and budget',perf_p:'Saved only on this device, so you only see pieces that work for you.',size_clothes:'Clothing size',size_jeans:'Jeans size',size_shoes:'Shoe size (EU)',max_p:'Maximum price per piece, in euros (empty = no limit)',save:'Save',footer:'Espejo · your style, quality pieces and the best sales in one place',disclosure:'Some links may be affiliate links: if you buy, Espejo may earn a small commission at no cost to you.',
cat_abrigo:'Coats',cat_top:'Knits & tops',cat_bottom:'Trousers',cat_vestido:'Dresses',cat_calzado:'Shoes',cat_bolso:'Bags',cat_accesorio:'Accessories',all:'All',max_top:'Tops',not_set:'Not set',no_limit:'No limit',
occ_todo:'All',occ_cena:'Dinner',occ_oficina:'Office',occ_finde:'Weekend',occ_evento:'Event',
over_max:'Over your maximum',size_ok:'Your size ({0}) in stock',no_size:'Your size is gone',size_unk:'Size not confirmed',buy:'Buy',boutique:'Boutique',other_zone:'Doesn’t ship to your region',fav_add:'Save to favourites',
n_products:'{0} products',n_hidden:'· {0} hidden by size, price or region',n_items:'{0} pieces',empty_sale:'Nothing fits right now. Try removing filters in “My profile”.',empty_favs:'Tap the heart on a piece to save it here.',few:'There aren’t enough pieces in your region to build looks yet. Come back soon: the catalogue updates every week.',saved_ok:'Saved. You now only see what works for you.',approx:'≈ €{0}',updated:'Updated {0}',
lk_titles:{cena:['Dinner with shine','Deep-toned evening','Table for two'],oficina:['Polished all week','Big meeting','Effortless office'],finde:['Slow weekend','Brunch and a stroll','Sunday best'],evento:['Perfect guest','Night to celebrate','All eyes on you'],todo:['Statement look','Easy elegance','Made to stand out']},
lk_dress:'The {1} {0} is the star piece: it needs little else.',lk_set:'Pair {0} with {1} for a balanced base.',lk_add:'Add {0} to finish the look.',lk_tip:{cena:'Wear your hair up and a gold piece of jewellery so the fabric shines.',oficina:'Tuck the top in and choose a structured bag.',finde:'Push the sleeves up and go for comfortable shoes with character.',evento:'Pick a bold lip and let the dress do the talking.',todo:'Keep accessories in one colour family for a clean finish.'}}};
let LANG=ls.get('espejo_lang',(navigator.language||'es').toLowerCase().startsWith('es')?'es':'en');if(!TX[LANG])LANG='es';
const t=(k,...a)=>{let s=(TX[LANG][k]??TX.es[k]??k);if(typeof s!=='string')return s;a.forEach((v,i)=>{s=s.replace('{'+i+'}',v)});return s};

/* ---------- países y tiendas ---------- */
const COUNTRIES=[['ES','España','Spain','eu'],['PT','Portugal','Portugal','eu'],['FR','Francia','France','eu'],['IT','Italia','Italy','eu'],['DE','Alemania','Germany','eu'],['NL','Países Bajos','Netherlands','eu'],['IE','Irlanda','Ireland','eu'],['GB','Reino Unido','United Kingdom','uk'],['US','Estados Unidos','United States','us'],['MX','México','Mexico','latam'],['CO','Colombia','Colombia','latam'],['PA','Panamá','Panama','latam'],['AR','Argentina','Argentina','latam'],['CL','Chile','Chile','latam'],['AU','Australia','Australia','au'],['AE','Emiratos Árabes','UAE','me']];
const TZ={'Europe/Madrid':'ES','Atlantic/Canary':'ES','Europe/Lisbon':'PT','Europe/Paris':'FR','Europe/Rome':'IT','Europe/Berlin':'DE','Europe/Amsterdam':'NL','Europe/Dublin':'IE','Europe/London':'GB','America/Mexico_City':'MX','America/Bogota':'CO','America/Panama':'PA','America/Santiago':'CL','Asia/Dubai':'AE'};
function guessCC(){let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
  if(TZ[z])return TZ[z];if(z.startsWith('America/Argentina'))return'AR';if(z.startsWith('Australia/'))return'AU';if(/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix)/.test(z))return'US';
  const r=(navigator.language||'').split('-')[1];return r&&COUNTRIES.some(c=>c[0]===r.toUpperCase())?r.toUpperCase():'ES'}
let CC=ls.get('espejo_cc',null)||guessCC();
const regionOf=cc=>(COUNTRIES.find(c=>c[0]===cc)||[0,0,0,'g'])[3];
const STORES={'the outnet':'g','net-a-porter':'g','mytheresa':'g','farfetch':'g','ssense':'g','moda operandi':'g','revolve':'g','fwrd':'g','shopbop':'g','yoox':'g','luisaviaroma':'g','cettire':'g','giglio':'g','italist':'g','coltorti':'g','eraldo':'g','zalando':'eu','arnotts':'eu','flannels':'uk','selfridges':'uk','harvey nichols':'uk','browns':'uk','liberty london':'uk','bloomingdale\'s':'us','saks fifth avenue':'us','neiman marcus':'us','nordstrom':'us','shop simon':'us','garmentory':'us','david jones':'au','the iconic':'au'};
function storeScore(o){const r=o.region||STORES[String(o.tienda||'').toLowerCase()],me=regionOf(CC);if(!r)return 2;if(r===me)return 0;if(r==='g')return 1;if((r==='uk'&&me==='eu')||(r==='eu'&&me==='uk'))return 1.5;return 3}
const inZone=o=>storeScore(o)<3;
function localize(u){const cc=CC.toLowerCase();try{const x=new URL(u),h=x.hostname;
  if(/theoutnet\.com|net-a-porter\.com|ssense\.com/.test(h))x.pathname=x.pathname.replace(/^\/[a-z]{2}-[a-z]{2}\//,'/en-'+cc+'/');
  else if(/mytheresa\.com/.test(h))x.pathname=x.pathname.replace(/^\/(euro|[a-z]{2})\/(en|de|es|fr|it)\//,'/'+cc+'/en/');
  else if(/yoox\.com|farfetch\.com/.test(h))x.pathname=x.pathname.replace(/^\/[a-z]{2}\//,'/'+cc+'/');
  return x.toString()}catch(e){return u}}
const buyUrl=p=>p.linkVerificado&&okUrl(p.link)?localize(p.link):'https://www.google.com/search?q='+encodeURIComponent(p.q||((p.marca||'')+' '+(p.nombreEn||p.nombre)))+'&gl='+CC.toLowerCase()+'&hl='+LANG;

/* ---------- perfil ---------- */
const SIZES={ropa:['XXS','XS','S','M','L','XL','XXL'],vaquero:['23','24','25','26','27','28','29','30','31','32','33','34'],calzado:['35','36','37','38','39','40','41','42']};
const CATK=['vestido','top','bottom','abrigo','calzado','bolso','accesorio'];
let perf=ls.get('espejo_perfil',{tallas:{},max:{}}),favs=new Set(ls.get('espejo_favs',[])),all=[],updated='',occ='todo',seed=1,fCat='todo',oAll=false;
const sizeKey=o=>o.categoria==='calzado'?'calzado':o.categoria==='bottom'&&o.tipoTalla==='vaquero'?'vaquero':['bolso','accesorio'].includes(o.categoria)?null:'ropa';
function fits(o){const mx=Number(perf.max&&perf.max[o.categoria]),pe=Number(o.precioEUR);
  if(mx>0&&pe>0&&pe>mx)return{ok:false,note:t('over_max')};
  const k=sizeKey(o),s=k&&perf.tallas&&perf.tallas[k];if(!s)return{ok:true,note:''};
  const av=Array.isArray(o.tallas)?o.tallas.map(x=>String(x).toUpperCase()):[];
  if(av.length)return av.includes(String(s).toUpperCase())?{ok:true,note:t('size_ok',s)}:{ok:false,note:t('no_size')};
  return{ok:true,note:t('size_unk')}}
const disc=o=>{const m=String(o.descuento||'').match(/(\d+)/);return m?+m[1]:0};
const sorted=()=>[...all].sort((a,b)=>storeScore(a)-storeScore(b)||(b.boutique?1:0)-(a.boutique?1:0)||disc(b)-disc(a));
const visible=()=>sorted().filter(o=>inZone(o)&&fits(o).ok);
const nm=p=>(LANG==='en'&&p.nombreEn)||p.nombre||'';

/* ---------- piezas visuales ---------- */
const COLORS=[[/negr|black/i,'#1e1e1e'],[/chocolat|marr|brown/i,'#5c3d2e'],[/camel|co[ñn]ac|tan|caramel/i,'#a87444'],[/crema|marfil|ivory|beige|cream|ecru/i,'#e4d9c6'],[/azul|denim|blue/i,'#35507a'],[/gris|grey|gray/i,'#8c8c8c'],[/verde|green/i,'#3e5a3f'],[/blanc|white/i,'#efede7'],[/burdeos|vino|burgundy/i,'#5f1f2b']];
const colorOf=c=>{for(const[r,h]of COLORS)if(r.test(c||''))return h;return'#a39181'};
const light=h=>{const n=parseInt(h.slice(1),16);return((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000>150};
function pic(p){if(okUrl(p.img))return `<img src="${esc(p.img)}" alt="${esc(nm(p))}" loading="lazy" referrerpolicy="no-referrer">`;const c=colorOf(p.color);
  return `<div class="tile" style="background:${c};color:${light(c)?'#111':'#fff'}">${esc(p.marca)}<small>${esc(nm(p))}</small></div>`}
const priceHtml=p=>`<span class="price">${p.precioAntes?`<s>${esc(p.precioAntes)}</s>`:''}<span class="now">${esc(p.precio||'')}</span></span>`;
const heart='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
function card(p){const u=buyUrl(p),f=fits(p);return `<div class="card">${p.descuento?`<span class="badge">${esc(String(p.descuento).split(' ')[0])}</span>`:''}<button type="button" class="fav" data-fav="${esc(p.id)}" aria-pressed="${favs.has(p.id)}" aria-label="${esc(t('fav_add'))}">${heart}</button><a class="ph" href="${esc(u)}" target="_blank" rel="noopener sponsored">${pic(p)}</a><span class="brand">${esc(p.marca)} · ${esc(p.tienda)}${p.boutique?' · '+esc(t('boutique')):''}${!inZone(p)?' · '+esc(t('other_zone')):''}</span><span>${esc(nm(p))}</span>${priceHtml(p)}${Number(p.precioEUR)>0&&!/€/.test(p.precio||'')?`<span class="brand">${esc(t('approx',Math.round(p.precioEUR)))}</span>`:''}${f.note?`<span class="brand">${esc(f.note)}</span>`:''}<a class="lnk" href="${esc(u)}" target="_blank" rel="noopener sponsored">${t('buy')}</a></div>`}
const W={top:1.1,vestido:2.3,bottom:1.8,abrigo:1.35,bolso:.95,calzado:.8,accesorio:.55};
function collage(pz){let L=pz.filter(p=>['top','vestido','bottom'].includes(p.categoria)),R=pz.filter(p=>!L.includes(p));
  if(!L.length||!R.length){const a=[...L,...R];L=a.filter((_,i)=>i%2===0);R=a.filter((_,i)=>i%2===1)}
  const pc=p=>`<a class="pc" style="flex:${W[p.categoria]||1} 1 0" href="${esc(buyUrl(p))}" target="_blank" rel="noopener sponsored" title="${esc(nm(p))}">${pic(p)}</a>`;
  return `<div class="board"><div class="col">${L.map(pc).join('')}</div><div class="col">${R.map(pc).join('')}</div></div>`}

/* ---------- looks por reglas ---------- */
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let x=Math.imul(s^s>>>15,1|s);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
const KW={cena:/terciopelo|velvet|sat[eé]n|satin|seda|silk|lentejuelas|sequin|tafet|taffeta/i,evento:/lentejuelas|sequin|gown|largo|maxi|sat[eé]n|satin|terciopelo|velvet/i,finde:/vaquero|jeans|ganchillo|crochet|lino|linen|punto|knit/i,oficina:/midi|crep[eé]|crepe|lana|wool|cachemir|cashmere|pantal/i};
function makeLooks(){const r=rng(seed*7919+occ.length),v=visible(),by=c=>v.filter(p=>p.categoria===c).sort(()=>r()-.5);
  const kw=KW[occ],score=p=>kw&&kw.test(p.nombre+' '+(p.nombreEn||''))?0:1;
  const dresses=by('vestido').sort((a,b)=>score(a)-score(b)),tops=by('top'),bottoms=by('bottom'),coats=by('abrigo'),shoes=by('calzado'),bags=by('bolso'),acc=by('accesorio');
  const looks=[],used=new Set(),titles=t('lk_titles')[occ]||t('lk_titles').todo,tips=t('lk_tip');
  const pick=(arr,i)=>arr.length?arr[i%arr.length]:null;
  for(let i=0;i<3;i++){let base=[];const sep=(occ==='oficina'||occ==='finde')&&tops.length&&bottoms.length;
    if(sep||!dresses.length){const tp=pick(tops,i),bt=pick(bottoms,i);if(tp&&bt)base=[tp,bt]}
    if(!base.length){const d=dresses.find(x=>!used.has(x.id))||pick(dresses,i);if(d)base=[d]}
    if(!base.length)break;base.forEach(x=>used.add(x.id));
    const extra=[pick(coats,i+(occ==='cena'?0:1)),pick(shoes,i),pick(bags,i),i%2===0?pick(acc,i):null].filter(Boolean);
    const pz=[...base,...extra];if(pz.length<2)continue;
    const exp=base.length===1?t('lk_dress',nm(base[0]).toLowerCase(),base[0].marca):t('lk_set',nm(base[0]).toLowerCase(),nm(base[1]).toLowerCase());
    const add=extra.length?' '+t('lk_add',extra.map(x=>nm(x).toLowerCase()).join(', ')):'';
    looks.push({titulo:titles[i%titles.length],pz,texto:exp+add,tip:tips[occ]||tips.todo})}
  return looks}
function lookBlock(l){return `<article class="stl">${collage(l.pz)}<div class="info"><span class="kick">${esc(t('occ_'+occ))} · ${t('n_items',l.pz.length)}</span><h3>${esc(l.titulo)}</h3><p>${esc(l.texto)}</p><p style="color:var(--mut)">${esc(l.tip)}</p>
  <div class="plist">${l.pz.map(p=>`<a class="prow" href="${esc(buyUrl(p))}" target="_blank" rel="noopener sponsored"><div class="th">${pic(p)}</div><div><b>${esc(nm(p))}</b><span>${esc(p.marca)} · ${esc(p.tienda)}</span></div><div style="text-align:right">${priceHtml(p)}<div class="buy">${t('buy')}</div></div></a>`).join('')}</div></div></article>`}

/* ---------- pintar ---------- */
function chips(el,list,cur,attr){el.innerHTML=list.map(([k,n])=>`<button type="button" ${attr}="${k}" aria-pressed="${k===cur}">${esc(n)}</button>`).join('')}
function render(){
  chips($('#occChips'),['todo','cena','oficina','finde','evento'].map(k=>[k,t('occ_'+k)]),occ,'data-occ');
  const looks=makeLooks();
  $('#lookList').innerHTML=looks.length?looks.map(lookBlock).join(''):`<p class="empty">${t('few')}</p>`;
  $('#heroBoard').innerHTML=looks[0]?collage(looks[0].pz):'';
  const v=visible(),hid=all.length-v.length,base=oAll?sorted():v;
  $('#oCount').textContent=(all.length?t('n_products',all.length):'')+(updated?' · '+t('updated',updated):'');
  $('#oHidden').textContent=hid?t('n_hidden',hid):'';
  const used=CATK.filter(k=>base.some(p=>p.categoria===k));
  chips($('#catChips'),[['todo',t('all')],...used.map(k=>[k,t('cat_'+k)])],fCat,'data-cat');
  const vo=fCat==='todo'?base:base.filter(p=>p.categoria===fCat);
  $('#oList').innerHTML=vo.length?`<div class="grid">${vo.map(card).join('')}</div>`:`<p class="empty">${t('empty_sale')}</p>`;
  const fv=sorted().filter(p=>favs.has(p.id));
  $('#favList').innerHTML=fv.length?`<div class="grid">${fv.map(card).join('')}</div>`:`<p class="empty">${t('empty_favs')}</p>`}
const opt=(list,v)=>`<option value="">${esc(t('not_set'))}</option>`+list.map(x=>`<option${x===v?' selected':''}>${x}</option>`).join('');
function applyLang(){document.documentElement.lang=LANG;
  document.querySelectorAll('[data-t]').forEach(n=>{n.textContent=t(n.dataset.t)});
  document.querySelectorAll('[data-ta]').forEach(n=>n.setAttribute('aria-label',t(n.dataset.ta)));
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===LANG)));
  $('#pais').innerHTML=COUNTRIES.map(c=>`<option value="${c[0]}"${c[0]===CC?' selected':''}>${LANG==='en'?c[2]:c[1]}</option>`).join('');
  const s=perf.tallas||{},m=perf.max||{};
  $('#tRopa').innerHTML=opt(SIZES.ropa,s.ropa);$('#tVaq').innerHTML=opt(SIZES.vaquero,s.vaquero);$('#tCal').innerHTML=opt(SIZES.calzado,s.calzado);
  $('#maxRow').innerHTML=CATK.map(k=>`<div><label for="m_${k}">${k==='top'?t('max_top'):t('cat_'+k)}</label><input id="m_${k}" type="number" inputmode="numeric" min="0" step="10" placeholder="${esc(t('no_limit'))}" value="${m[k]>0?m[k]:''}"></div>`).join('');
  render()}

/* ---------- vistas ---------- */
const tabs=['looks','rebajas','favoritos','perfil'];
function showTab(){const h=location.hash.slice(1);if(h==='looks-lista'){return}
  const s=tabs.includes(h)?h:'looks';tabs.forEach(x=>{$('#t-'+x).hidden=x!==s;const a=document.querySelector(`nav a[data-tab="${x}"]`);x===s?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});scrollTo(0,0)}
addEventListener('hashchange',showTab);

/* ---------- eventos ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.lang){LANG=b.dataset.lang;ls.set('espejo_lang',LANG);applyLang();return}
  if(b.dataset.occ){occ=b.dataset.occ;seed=1;render();return}
  if(b.dataset.cat){fCat=b.dataset.cat;render();return}
  if(b.dataset.fav){const id=b.dataset.fav;favs.has(id)?favs.delete(id):favs.add(id);ls.set('espejo_favs',[...favs]);render();return}
  if(b.id==='shuffle'){seed++;render();$('#looks-lista').scrollIntoView({behavior:'smooth'})}});
$('#pais').addEventListener('change',e=>{CC=e.target.value;ls.set('espejo_cc',CC);render()});
$('#oAll').addEventListener('change',e=>{oAll=e.target.checked;render()});
$('#perfForm').addEventListener('submit',e=>{e.preventDefault();const max={};CATK.forEach(k=>{const v=Number($('#m_'+k).value);if(v>0)max[k]=v});
  perf={tallas:{ropa:$('#tRopa').value,vaquero:$('#tVaq').value,calzado:$('#tCal').value},max};ls.set('espejo_perfil',perf);$('#perfSt').textContent=t('saved_ok');render()});

showTab();applyLang();
fetch('data/catalog.json',{cache:'no-cache'}).then(r=>r.json()).then(d=>{all=Array.isArray(d.prendas)?d.prendas:[];updated=d.actualizado||'';render()}).catch(()=>{$('#oList').innerHTML=`<p class="empty">${t('empty_sale')}</p>`});
})();

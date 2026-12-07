/* Espejo · web estática: catálogo, looks por reglas, favoritos y perfil guardados en el navegador */
(function(){
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const okUrl=u=>/^(https:\/\/|blob:)/i.test(String(u||''))?String(u):'';
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------- textos ---------- */
const TX={
es:{gone_pc:'Ya no está a la venta',sim_seen:'Parece: {0}',rename:'Editar',rename_q:'Nombre de la prenda',c_batch:'Añadiendo {0} de {1}…',c_batch_ok:'{0} prendas añadidas. Toca cada una para cambiarle el nombre si quieres.',c_multi:'Puedes elegir varias fotos a la vez: cada una será una prenda del tipo que elijas.',local_price:'Precio de la tienda en tu país',worn_today:'Hoy llevas:',unwear:'Borrar selección',unwear_ok:'Selección de hoy borrada',crm_w:'✦ Todo con mi armario',crm_c:'✦ Todo con chollos',crm_mix:'✦ Mezcla sorpresa',crm_anchor:'Partir de una prenda',crm_anchor_p:'Elige un hueco y una prenda de abajo: completo el resto del outfit para que combine.',sub_fab:'Tejidos',cr_occ:'¿Para qué ocasión?',cr_occ_any:'Cualquiera',focc_none:'No tienes outfits para esta ocasión todavía.',by_you:'creado por ti',my_out_h:'Tus outfits creados',tuto_again:'Ver el tutorial de Espejo',tu_prev:'Atrás',tu_start:'Empezar',tu_1h:'Bienvenid@ a Espejo',tu_1p:'Tu armario, tu estilo y las mejores prendas de diseñador rebajadas, en un solo sitio. Te enseño cómo funciona en 30 segundos.',tu_2h:'Chollos',tu_2p:'Prendas de calidad con grandes descuentos, elegidas para tu estilo y tu talla. Dale al corazón a lo que te guste y al corazón roto a lo que no: Espejo aprende de ti.',tu_3h:'Probador',tu_3p:'Outfits creados para ti según la ocasión y tu estilo. Crea los tuyos con tu armario y los chollos, busca prendas con una foto y pregunta a tus amig@s «¿cuál me pongo?».',tu_4h:'Lookbook',tu_4p:'Cada mañana te propongo qué ponerte según el tiempo. Hazte una foto al espejo: reconozco tus prendas, las guardo en tu armario y tu diario se llena solo.',tu_5h:'Armario',tu_5p:'Todas tus prendas, tu inspiración y los armarios de tus amig@s para pedir prestado. Si no te apetece fotografiarlo todo, te lo digitalizamos.',tu_6h:'Perfil',tu_6p:'Tu estilo, tus tallas y tu presupuesto, tus favoritos y tus amig@s. Ahora, un test de 1 minuto para conocer tu estilo.',mt_hoy:'Hoy',mt_diario:'Mi diario',hoy_k:'Tu outfit de hoy',hoy_q:'¿Qué me pongo hoy?',hoy_empty:'Añade algunas prendas a tu armario (o hazte la foto) y cada mañana te propondré qué ponerte según el tiempo.',hoy_add:'Ir a mi armario',wx_none:'Con lo que tienes en tu armario:',wx_cold2:'Hace mucho frío: abrigo, punto y botas.',wx_cold:'Hace frío: abrígate y apuesta por el punto.',wx_cool:'Fresquito: una chaqueta o abrigo ligero.',wx_mild:'Buena temperatura: perfecto para capas ligeras.',wx_hot:'Hace calor: tejidos frescos y calzado abierto.',wx_rain:'lluvia',wx_change:'cambiar',wx_ask:'¿En qué ciudad estás?',wx_nf:'No he encontrado esa ciudad',manual_h:'¿Falta alguna prenda? Márcala o añádela a mano',cal_show:'Ver en calendario',dg_empty:'Tu diario se llenará con tus fotos del espejo. ¡Hazte la primera en «Hoy»!',cr_ideas:'Ideas de nombre (toca una o escribe el tuyo):',ps_style:'Tu estilo',ps_saved:'Lo que has guardado',ps_social:'Amig@s y correos',fp_empty:'Aún no has guardado nada. Dale al corazón a outfits y prendas y aparecerán aquí.',fp_all:'Ver todos mis favoritos',fp_n:'{0} outfits · {1} prendas',nav_prob:'Probador',prob_p:'Outfits hechos para ti, crea los tuyos y pregunta a tus amig@s cuál te pones.',pn_looks:'Outfits para ti',pn_create:'Crea tu outfit',pn_vote:'¿Cuál me pongo?',pn_search:'Buscar por foto',cr_h:'Crea tu outfit',cr_p:'Elige un hueco de la plantilla y rellénalo con prendas de tu armario o de Chollos. Todos los outfits quedan con el mismo estilo de revista.',cr_empty:'Tu outfit aparecerá aquí',cr_add:'Añadir',cr_src_armario:'Mi armario',cr_src_chollos:'Chollos',cr_none_closet:'No tienes prendas de este tipo en tu armario. Prueba en Chollos.',cr_none_shop:'Ahora mismo no hay chollos de este tipo.',cr_name:'Ponle nombre (opcional)',cr_save:'Guardar outfit',cr_saved:'Outfit guardado en Favoritos',cr_mine:'Mi outfit',slot_top:'Arriba',slot_bottom:'Abajo',slot_vestido:'Vestido',slot_abrigo:'Abrigo',slot_chaqueta:'Blazer o chaqueta',slot_calzado:'Calzado',slot_bolso:'Bolso',slot_accesorio:'Accesorio',hl_k:'Tu outfit de hoy',hl_go:'Ver más en el Probador',priv_link:'Privacidad y condiciones',fs_k1:'Nuevo · cada mes',fs_d1:'Tus outfits del mes en una portada de revista, lista para stories.',fs_k2:'Tu año en Espejo',fs_d2:'Tus outfits, tu color y tu prenda MVP, como el de Spotify.',sub_friends:'De mis amig@s',sub_friends_h:'Los armarios de tus amig@s',sub_items:'Mis prendas',go_favs:'Mis favoritos',dg_country_l:'País',cv_tag:'Tu armario, tu historia',cv_col:'El color del mes: {0}',cv_mvp:'La prenda estrella: {0}',wr_your:'Tu año',wr_swipe:'Desliza',wr_l1:'Te miraste al espejo',wr_l2:'veces este año',wr_l3:'Tu mejor racha: {0} días seguidos',wr_c1:'Tu color del año',wr_c2:'Lo llevaste más que ningún otro',wr_s1:'Outfits',wr_s2:'Tu color',wr_s3:'Tu prenda MVP',wr_s4:'Mejor racha',wr_hint:'Desliza para ver todo tu año · comparte la que más te guste',nav_digi:'Digitalizar',dg_kick:'Red Espejo',dg_h:'Te digitalizamos el armario',dg_upto:'hasta 200 prendas',dg_p:'Una digitalizador@ de la Red Espejo va a tu casa, fotografía tus prendas y las sube a tu armario de Espejo, recortadas y con su marca. Tú solo abres el armario.',dg_book_h:'Pedir cita',dg_login:'Para pedir cita o apuntarte, entra en tu cuenta desde «Mi perfil».',dg_city:'Ciudad',dg_items:'Nº de prendas aprox.',dg_dates:'Días y horas que te vienen bien',dg_contact:'Teléfono, email o @instagram',dg_msg:'Algo más (opcional)',dg_send:'Pedir cita',dg_dir:'Digitalizador@s cerca de ti',dg_max:'Precio máximo (€)',dg_join_h:'¿Quieres digitalizar armarios? Apúntate',dg_join_p:'Gana dinero digitalizando armarios con Espejo. Únete a la Red Espejo (40 € por hasta 200 prendas, una tarde) o pon tu propio precio.',dg_name:'Tu nombre o el de tu marca',dg_country:'País (ES, MX, US…)',dg_red:'Me uno a la Red Espejo: 40 € por hasta 200 prendas',dg_ownprice:'Tu precio (p. ej. 60 € la sesión)',dg_serv:'Qué ofreces (digitalizar, ordenar, asesoría…)',dg_bio:'Cuéntate en dos líneas',dg_join_btn:'Aparecer en el directorio',dg_del:'Borrar mi ficha',cv_kick:'Este mes',wr_looks:'Outfits este año',wr_mvp:'Tu prenda MVP',wr_times:'Puesta {0} veces',wr_streak:'Racha más larga',wr_closet:'Prendas en tu armario',wr_days:'{0} días',f_clear:'Quitar todos los filtros',f_cleared:'Filtros quitados',mag_ok:'Tu foto ya parece de revista ✦',surp_btn:'Sorpréndeme',surp_h:'Tu outfit sorpresa',surp_p:'con lo que ya tienes. ¿No te convence? Pide otro.',surp_again:'Otro',surp_wear:'Me lo pongo hoy',badge_new:'¡Nueva insignia! ★',ret_h:'Retos de la semana',ret_sinnegro:'Semana sin negro',ret_accesorio:'Un accesorio distinto cada día',ret_repite:'5 outfits con la misma prenda',ret_done:'Conseguido',ret_total:'Insignias ganadas: {0}',buy_h:'¿Me lo compro?',buy_price:'¿Cuánto cuesta? (opcional)',buy_looks:'Harías {0} outfits con lo que ya tienes',buy_cpu:'Coste por uso estimado: {0}',buy_yes:'Sí, cómpratelo: combina con tu armario y le sacarás partido.',buy_think:'Piénsatelo: ya tienes algo muy parecido.',buy_maybe:'Solo si te enamora: combina con poco de lo que tienes.',trip_h:'Maleta o evento',trip_ph:'«7 días en Lisboa» o «boda en el campo en mayo»',trip_go:'Planear',trip_sum:'Lleva {0} prendas y tendrás {1} outfits para {2} días',trip_miss:'Te faltaría: {0}. Aquí tienes chollos para eso:',sell_h:'Vende lo que no usas',sell_p:'{0} prendas llevan más de 2 meses sin salir del armario.',sell_btn:'Vender en Vinted',sell_keep:'Me la quedo',sell_txt:'En muy buen estado. Vendo porque apenas la uso.',sell_copied:'Texto copiado: pégalo en Vinted junto a la foto.',st_looks:'Outfits',st_color:'Tu color',st_mvp:'Prenda estrella',st_mes:'Mi portada del mes',st_wrapped:'Mi Espejo Wrapped',close:'Cerrar',share:'Compartir',tono_l:'Tono de tu estilista',tono_c:'Cariños@',tono_s:'Sincer@ sin filtros',tono_g:'Amig@ gamberr@',f_sizes:'Tus tallas: puedes marcar varias (se guardan en tu perfil)',brand_ph:'Marca (opcional)',del_photo:'Borrar foto',det_like:'¿Cuál se parece más? Si eliges una, usamos su foto en tu armario:',det_mine:'Mi recorte',det_buy:'Ver en la tienda',det_google:'Buscar más en Google',det_wait:'Buscando las prendas de tu foto… (la primera vez tarda unos segundos)',det_fail:'No he podido analizar la foto en este móvil. Añade las prendas abajo.',det_none:'No he encontrado prendas claras en la foto. Prueba con una foto de cuerpo entero y buena luz, o añádelas abajo.',det_h:'Esto es lo que llevas hoy',det_p:'Revisa el nombre, el tipo y, si quieres, la marca. «Buscar en Google Lens» abre tu foto original: toca la prenda en Lens para buscarla.',det_same:'Es mi {0}',det_skip:'No es esto',det_keep:'Sí, guardar',det_save:'Guardar en mi armario',det_done:'Listo: {0} prendas en tu armario y en tu diario de hoy.',lens_btn:'Buscar en Google Lens',lens_fallback:'Abre Google Lens y elige la foto de la prenda de tu galería.',filter:'Filtrar',sort_by:'Ordenar por',p_min:'Precio mínimo',p_max:'Precio máximo',p_clear:'Quitar',empty_range:'No hay nada de tu estilo en ese rango de precio ahora mismo. Prueba a ampliarlo o mira «Todos los chollos».',look_no:'Esta combinación no me gusta',look_no_t:'Entendido: no volveremos a combinarlo así. Las prendas no cuentan como «no me gusta».',look_save:'Guardar outfit',look_saved:'Outfit guardado en Favoritos. Te haremos más así.',looks_saved_h:'Tus outfits ({0})',pieces_saved_h:'Tus prendas favoritas',nav_home:'Inicio',empty_max:'Ahora mismo no hay nada de tu estilo por debajo de {0}. Prueba con otro precio o con «Todos los chollos».',tag_new:'Nueva',tag_hot:'Superchollo',tag_last:'Última talla',tag_drop:'Ha bajado {0}',ord_ti:'Para ti',ord_desc:'Más descuento',ord_low:'Más baratas',ord_new:'Nuevas primero',max_any:'Cualquier precio',max_lt:'Hasta {0}',new_h:'Nuevas esta semana ({0})',drop_msg:'{0} de tus favoritos han bajado de precio desde que les diste al corazón.',drop_toast:'¡{0} de tus favoritos han bajado de precio!',strip_h:'Chollos para ti',strip_all:'Ver todas',strip_upto:'hasta -{0}%',nofav:'No me gusta',nofav_t:'Entendido: te enseñaremos menos cosas así.',sw_h:'¿Te gusta o no?',sw_p:'Dale al corazón si te gusta y al corazón roto si no. Así afinamos mucho más.',sw_yes:'Me gusta',sw_no:'No me gusta',because:'Porque te gustó: {0}',more_you:'Más para ti',liked_t:'Guardado. Te enseñamos más cosas así.',for_you:'Para ti',all_sale:'Todos los chollos',for_you_n:'{0} prendas elegidas para tu estilo ({1}). Cuanto más uses el corazón, más afina.',for_you_none:'Haz el test de estilo en «Mi perfil» o dale al corazón a lo que te guste y aquí verás solo lo tuyo.',tip_day:'Hazte la foto de cuerpo entero, con buena luz: reconocemos tus prendas solas y las guardamos en tu armario. Si alguna no sale, añádela abajo.',g_h:'Cómo digitalizar tus prendas para que queden perfectas',g1:'Haz una foto a la prenda: extendida sobre la cama, el suelo o colgada en una pared lisa, con buena luz y sin nada alrededor.',g2:'Ábrela con Google Lens (en la app de Google o en Google Fotos, botón «Lens»; en iPhone también desde la app de Google).',g3:'Busca entre los resultados tu misma prenda (o la más parecida) en una tienda, con la foto sobre fondo blanco.',g4:'Mantén pulsada esa foto y elige «Guardar en Fotos» (o haz una captura y recórtala).',g5:'Aquí, pulsa «Foto de la prenda» y elige esa imagen. Nosotros recortamos el fondo por ti.',g6:'Si no la encuentras con Lens, sube tu propia foto: el recorte funciona mejor con fondo liso y de un color distinto al de la prenda.',g_tip:'Lo más fácil: sube día a día lo que te vas poniendo. Y si te ves con ganas, hazlo por secciones: primero todos los jerséis, luego todos los pantalones, después vestidos, zapatos, bolsos…',q_step:'Pregunta {0} de {1}',q_skip:'Saltar',q_next:'Siguiente',q_end:'Ver mis outfits',q_redo:'Repetir el test de estilo',q_start:'Hacer el test de estilo',taste_h:'Tu estilo',taste_is:'Lo que más te pega ahora: {0}',taste_none:'Aún no sabemos tu estilo. Haz el test (1 minuto) y dale al corazón a lo que te guste.',taste_how:'Se ajusta solo con lo que marcas con el corazón, las prendas de tu armario y tus fotos de inspiración.',c_photo:'Foto de la prenda',c_cutting:'Recortando…',c_photo_ok:'Foto lista ✓',c_addphoto:'Añadir foto',c_chphoto:'Cambiar foto',sim_h:'¿Has visto algo que te encanta?',sim_p:'Sube la foto de una prenda o de un outfit y buscaremos lo más parecido al mejor precio. Además, te diremos si ya tienes algo similar en tu armario.',sim_cat:'¿Qué es?',sim_btn:'Subir foto',sim_btn2:'Probar con otra foto',sim_look:'Outfit completo',sim_wait:'Buscando…',sim_cols:'Colores que veo: {0}',sim_opts:'5 opciones de calidad rebajadas',sim_few:'Ahora mismo hay pocas prendas así en tu zona; esta semana el catálogo se amplía.',sim_has:'Puedes comprar uno nuevo, pero ya tienes algo parecido en tu armario: {0}. Pruébalo primero con lo que tienes.',sim_hasnt:'No tienes nada parecido en tu armario: esta compra sí suma.',sim_noc:'Añade tus prendas en Armario (o con tu foto diaria) y te diré si ya tienes algo parecido.',sim_inv:'Mejor gasta aquí para completar tu armario',sim_gap:'No tienes {0} en tu armario. Para tu estilo ({1}), lo que más rinde: {2}.',sim_few2:'Tienes pocos {0} ({1}). Para tu estilo ({2}), invierte en: {3}.',sim_done:'Tu armario ya tiene lo básico. Para tu estilo ({0}), la próxima pieza de inversión: {1}.',sim_gen:'No tienes {0} en tu armario: es lo que más partido le sacará a lo que ya tienes. Mejor una pieza buena en un color neutro.',sim_gen2:'Tienes pocos {0} ({1}): una pieza buena en un color neutro te dará muchas más combinaciones.',sim_gen3:'Tu armario ya tiene lo básico: invierte en una pieza especial que te encante y combine con lo que ya tienes.',sim_how:'Busco por tipo de prenda, color y tu estilo; no reconozco la prenda exacta de la foto.',nav_insp:'Inspiración',occ_l:'Ocasión',sty_l:'Estilo',sty_todo:'Mi estilo',insp_h:'Tu inspiración',insp_add:'Subir fotos',insp_p:'',insp_n:'{0} fotos',insp_saving:'Guardando fotos…',insp_saved:'Listo: tu paleta y tus estilos se han actualizado.',insp_fail:'No se han podido guardar las fotos ({0}). Prueba con otras o mándame una captura.',dna_h:'Lo que dice tu inspiración',dna_pal:'Tu paleta',dna_sty:'Estilos que más encajan',dna_empty:'Sube unas cuantas fotos para descubrir tu paleta y tus estilos.',sty_keys:'Claves',sty_auto:'Según tu estilo: {0}',nav_mirror:'Lookbook',nav_closet:'Armario',mir_cta:'Foto de hoy',mir_h:'Tu foto de hoy',mir_p:'Hazte una foto al espejo: reconocemos tus prendas, las guardamos en tu armario y tu diario se construye solo.',take:'Hacer o subir la foto',retake:'Cambiar la foto',wearing:'¿Qué llevas hoy?',wearing_p:'Toca las prendas que llevas. Si alguna es nueva, añádela abajo con su foto y se guarda en tu armario.',name_ph:'Vaquero acampanado',add:'Añadir',save_day:'Guardar el día',saved_day:'Guardado en tu diario.',need_photo:'Primero hazte la foto.',streak:'{0} días seguidos',streak1:'Primer día de racha',worn1:'Puesta 1 vez',idea_h:'Idea para hoy',idea_need:'Añade al menos una parte de arriba y una de abajo, o un vestido, para recibir ideas con tu armario.',idea_old:'Rescata {0}: hace {1} días que no lo llevas.',idea_new:'Estrena {0}: todavía no lo has llevado.',cal_h:'Tu diario de outfits',closet_h:'Tu armario',closet_empty:'Tu armario se irá llenando con tus fotos diarias. También puedes añadir prendas aquí.',worn:'Puesta {0} veces',never:'Sin estrenar',last:'Última vez hace {0} días',today_w:'Hoy',forgotten:'Llevas más de un mes sin ponerte: {0}.',repeated:'Esta semana has repetido mucho: {0}.',remove:'Quitar',sure:'¿Seguro?',col_list:['Negro','Blanco','Crema','Beige','Camel','Marrón','Gris','Azul','Denim','Verde','Rojo','Rosa','Burdeos','Estampado'],days:['L','M','X','J','V','S','D'],months:['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'],nav_looks:'Outfits',nav_sale:'Chollos',nav_favs:'Favoritos',nav_profile:'Perfil',country:'País',ann:'Lujo a tu precio',hero_h:'Outfits creados para ti',hero_p:'Piezas de diseñador rebajadas en boutiques y tiendas que envían a tu país, combinadas en outfits listos para comprar.',see_looks:'Ver outfits',see_sale:'Ver chollos',moments_h:'Outfits para cada momento',shuffle:'Otras combinaciones',sale_h:'Chollos de diseñador',sale_note:'Boutiques y tiendas de tu zona primero. Los precios y tallas pueden cambiar: compruébalos siempre en la tienda.',show_all:'Ver también lo que no encaja',favs_h:'Tus favoritos',perf_h:'Tu talla y tu presupuesto',perf_p:'Se guarda en este dispositivo y, si tienes cuenta, también en tu cuenta. Así solo verás prendas que te sirvan.',size_clothes:'Talla de ropa',size_jeans:'Talla de vaquero',size_shoes:'Número de calzado',max_p:'Precio máximo por prenda, en euros (vacío = sin límite)',save:'Guardar',footer:'Espejo · tu estilo, prendas de calidad y las mejores rebajas en un solo sitio',disclosure:'Algunos enlaces pueden ser de afiliado: si compras, Espejo puede recibir una pequeña comisión sin coste para ti.',
cat_abrigo:'Abrigos',cat_chaqueta:'Blazers y chaquetas',cat_top:'Punto y tops',cat_bottom:'Pantalones y vaqueros',cat_falda:'Faldas',cat_vestido:'Vestidos',cat_calzado:'Zapatos',cat_bolso:'Bolsos',cat_accesorio:'Accesorios',all:'Todo',max_top:'Partes de arriba',not_set:'Sin indicar',no_limit:'Sin límite',
occ_todo:'Todos',occ_cena:'Cena',occ_oficina:'Oficina',occ_finde:'Fin de semana',occ_evento:'Evento',
over_max:'Supera tu máximo',size_ok:'Tu talla {0} disponible',no_size:'Sin tu talla',size_unk:'Talla sin confirmar',buy:'Comprar',boutique:'Boutique',other_zone:'No envía a tu zona',fav_add:'Guardar en favoritos',
n_products:'{0} productos',n_hidden:'· {0} ocultas por talla, precio o zona',n_items:'{0} prendas',empty_sale:'No hay rebajas que encajen ahora mismo. Prueba a quitar filtros en «Mi perfil».',empty_favs:'Pulsa el corazón de una prenda para guardarla aquí.',few:'Todavía no hay prendas suficientes en tu zona para montar outfits. Vuelve pronto: el catálogo se actualiza cada semana.',saved_ok:'Guardado. Ya solo ves lo que encaja contigo.',approx:'≈ {0} €',instore:'En la tienda: {0}',updated:'Actualizado el {0}',
lk_titles:{cena:['Cena con brillo','Velada en tonos profundos','Mesa para dos'],oficina:['Pulida de lunes a viernes','Reunión importante','Oficina sin esfuerzo'],finde:['Fin de semana sin prisas','Brunch y paseo','Domingo bonito'],evento:['Invitada perfecta','Noche de celebración','Todas las miradas'],todo:['Outfit protagonista','Elegancia fácil','Para destacar']},
lk_dress:'El {0} de {1} es la pieza protagonista: no necesita mucho más.',lk_set:'Combina {0} con {1} para una base equilibrada.',lk_add:'Suma {0} para rematar el outfit.',lk_tip:{cena:'Lleva el pelo recogido y una joya dorada para que el tejido brille.',oficina:'Mete la parte de arriba por dentro y elige un bolso estructurado.',finde:'Remanga las mangas y apuesta por calzado cómodo con carácter.',evento:'Elige un labio intenso y deja que el vestido hable.',todo:'Mantén los accesorios en la misma gama de color para un acabado limpio.'}},
en:{gone_pc:'No longer for sale',sim_seen:'Looks like: {0}',rename:'Edit',rename_q:'Name of the piece',c_batch:'Adding {0} of {1}…',c_batch_ok:'{0} pieces added. Tap each to rename it if you like.',c_multi:'You can pick several photos at once: each becomes a piece of the type you choose.',local_price:'Store price in your country',worn_today:'Today you’re wearing:',unwear:'Clear selection',unwear_ok:'Today’s selection cleared',crm_w:'✦ All from my wardrobe',crm_c:'✦ All from steals',crm_mix:'✦ Surprise mix',crm_anchor:'Start from a piece',crm_anchor_p:'Pick a slot and a piece below: I’ll complete the outfit to match.',sub_fab:'Fabrics',cr_occ:'For which occasion?',cr_occ_any:'Any',focc_none:'No outfits for this occasion yet.',by_you:'created by you',my_out_h:'Outfits you created',tuto_again:'See the Espejo tutorial',tu_prev:'Back',tu_start:'Start',tu_1h:'Welcome to Espejo',tu_1p:'Your wardrobe, your style and the best designer pieces on sale, all in one place. Here’s how it works in 30 seconds.',tu_2h:'Steals',tu_2p:'Quality pieces at big discounts, picked for your style and size. Heart what you like and broken-heart what you don’t: Espejo learns from you.',tu_3h:'Fitting room',tu_3p:'Outfits made for you by occasion and style. Build your own with your wardrobe and steals, search pieces with a photo and ask friends “which one?”.',tu_4h:'Lookbook',tu_4p:'Every morning I suggest what to wear for the weather. Take a mirror photo: I recognise your pieces, save them to your wardrobe and your diary fills itself.',tu_5h:'Wardrobe',tu_5p:'All your pieces, your inspiration and your friends’ wardrobes to borrow from. If you don’t feel like photographing everything, we’ll digitise it for you.',tu_6h:'Profile',tu_6p:'Your style, sizes and budget, your favourites and your friends. Now, a 1-minute quiz to get to know your style.',mt_hoy:'Today',mt_diario:'My diary',hoy_k:'Your outfit today',hoy_q:'What should I wear today?',hoy_empty:'Add some pieces to your wardrobe (or take your photo) and every morning I’ll suggest what to wear for the weather.',hoy_add:'Go to my wardrobe',wx_none:'With what’s in your wardrobe:',wx_cold2:'It’s freezing: coat, knits and boots.',wx_cold:'It’s cold: wrap up and go for knits.',wx_cool:'Chilly: a jacket or light coat.',wx_mild:'Nice weather: perfect for light layers.',wx_hot:'It’s hot: breezy fabrics and open shoes.',wx_rain:'rain',wx_change:'change',wx_ask:'Which city are you in?',wx_nf:'City not found',manual_h:'Missing a piece? Tick it or add it by hand',cal_show:'Show as calendar',dg_empty:'Your diary fills up with your mirror photos. Take the first one in “Today”!',cr_ideas:'Name ideas (tap one or write your own):',ps_style:'Your style',ps_saved:'What you’ve saved',ps_social:'Friends & emails',fp_empty:'Nothing saved yet. Heart outfits and pieces and they’ll show up here.',fp_all:'See all my favourites',fp_n:'{0} outfits · {1} pieces',nav_prob:'Fitting room',prob_p:'Outfits made for you, build your own and ask friends which one to wear.',pn_looks:'Outfits for you',pn_create:'Build a outfit',pn_vote:'Which one?',pn_search:'Search by photo',cr_h:'Build your outfit',cr_p:'Pick a slot in the template and fill it with pieces from your wardrobe or from Steals. Every outfit gets the same magazine style.',cr_empty:'Your outfit will appear here',cr_add:'Add',cr_src_armario:'My wardrobe',cr_src_chollos:'Steals',cr_none_closet:'No pieces of this type in your wardrobe. Try Steals.',cr_none_shop:'No steals of this type right now.',cr_name:'Name it (optional)',cr_save:'Save outfit',cr_saved:'Outfit saved to Favourites',cr_mine:'My outfit',slot_top:'Top',slot_bottom:'Bottom',slot_vestido:'Dress',slot_abrigo:'Coat',slot_chaqueta:'Blazer or jacket',slot_calzado:'Shoes',slot_bolso:'Bag',slot_accesorio:'Accessory',hl_k:'Your outfit today',hl_go:'More in the Fitting room',priv_link:'Privacy & terms',fs_k1:'New · every month',fs_d1:'Your month’s outfits as a magazine cover, ready for stories.',fs_k2:'Your year on Espejo',fs_d2:'Your outfits, your colour and your MVP piece, Spotify-style.',sub_friends:'From friends',sub_friends_h:'Your friends’ wardrobes',sub_items:'My pieces',go_favs:'My favourites',dg_country_l:'Country',cv_tag:'Your wardrobe, your story',cv_col:'Colour of the month: {0}',cv_mvp:'The star piece: {0}',wr_your:'Your year',wr_swipe:'Swipe',wr_l1:'You looked in the mirror',wr_l2:'times this year',wr_l3:'Best streak: {0} days in a row',wr_c1:'Your colour of the year',wr_c2:'You wore it more than any other',wr_s1:'Outfits',wr_s2:'Your colour',wr_s3:'Your MVP piece',wr_s4:'Best streak',wr_hint:'Swipe through your year · share your favourite',nav_digi:'Digitise',dg_kick:'Espejo Network',dg_h:'We digitise your wardrobe',dg_upto:'up to 200 pieces',dg_p:'An Espejo Network digitiser comes to your home, photographs your pieces and uploads them to your Espejo wardrobe, cut out and with their brand. You just open your wardrobe.',dg_book_h:'Book',dg_login:'To book or join, log in from “My profile”.',dg_city:'City',dg_items:'Approx. number of pieces',dg_dates:'Days and times that suit you',dg_contact:'Phone, email or @instagram',dg_msg:'Anything else (optional)',dg_send:'Book',dg_dir:'Digitisers near you',dg_max:'Max price (€)',dg_join_h:'Want to digitise wardrobes? Join',dg_join_p:'Earn money digitising wardrobes with Espejo. Join the Espejo Network (€40 for up to 200 pieces, one afternoon) or set your own price.',dg_name:'Your name or brand',dg_country:'Country (ES, MX, US…)',dg_red:'I’m joining the Espejo Network: €40 for up to 200 pieces',dg_ownprice:'Your price (e.g. €60 per session)',dg_serv:'What you offer (digitising, organising, styling…)',dg_bio:'Tell us about you in two lines',dg_join_btn:'Join the directory',dg_del:'Delete my profile',cv_kick:'This month',wr_looks:'Outfits this year',wr_mvp:'Your MVP piece',wr_times:'Worn {0} times',wr_streak:'Longest streak',wr_closet:'Pieces in your wardrobe',wr_days:'{0} days',f_clear:'Clear all filters',f_cleared:'Filters cleared',mag_ok:'Your photo now outfits like a magazine ✦',surp_btn:'Surprise me',surp_h:'Your surprise outfit',surp_p:'with what you already own. Not convinced? Get another.',surp_again:'Another',surp_wear:'Wearing it today',badge_new:'New badge! ★',ret_h:'This week’s challenges',ret_sinnegro:'A week without black',ret_accesorio:'A different accessory every day',ret_repite:'5 outfits with the same piece',ret_done:'Done',ret_total:'Badges earned: {0}',buy_h:'Should I buy it?',buy_price:'How much is it? (optional)',buy_looks:'You’d make {0} outfits with what you own',buy_cpu:'Estimated cost per wear: {0}',buy_yes:'Yes, buy it: it works with your wardrobe.',buy_think:'Think twice: you already own something very similar.',buy_maybe:'Only if you love it: it goes with little of what you own.',trip_h:'Suitcase or event',trip_ph:'“7 days in Lisbon” or “country wedding in May”',trip_go:'Plan',trip_sum:'Pack {0} pieces for {1} outfits over {2} days',trip_miss:'You’d be missing: {0}. Steals for that:',sell_h:'Sell what you don’t wear',sell_p:'{0} pieces haven’t left the wardrobe in over 2 months.',sell_btn:'Sell on Vinted',sell_keep:'Keep it',sell_txt:'Very good condition. Selling as I barely wear it.',sell_copied:'Text copied: paste it on Vinted with the photo.',st_looks:'Outfits',st_color:'Your colour',st_mvp:'MVP piece',st_mes:'My cover of the month',st_wrapped:'My Espejo Wrapped',close:'Close',share:'Share',tono_l:'Your stylist’s tone',tono_c:'Sweet',tono_s:'Brutally honest',tono_g:'Cheeky friend',f_sizes:'Your sizes: pick as many as you like (saved to your profile)',brand_ph:'Brand (optional)',del_photo:'Delete photo',det_like:'Which one outfits most like it? If you pick one, we use its photo in your wardrobe:',det_mine:'My cut-out',det_buy:'See in store',det_google:'Search more on Google',det_wait:'Finding the pieces in your photo… (takes a few seconds the first time)',det_fail:'I couldn’t analyse the photo on this device. Add your pieces below.',det_none:'No clear pieces found. Try a full-length photo in good light, or add them below.',det_h:'This is what you’re wearing today',det_p:'Check the name, type and, if you like, the brand. “Search with Google Lens” opens your original photo: tap the piece in Lens to search it.',det_same:'It’s my {0}',det_skip:'Not this',det_keep:'Yes, keep',det_save:'Save to my wardrobe',det_done:'Done: {0} pieces in your wardrobe and today’s diary.',lens_btn:'Search with Google Lens',lens_fallback:'Open Google Lens and pick the photo of the piece from your gallery.',filter:'Filter',sort_by:'Sort by',p_min:'Min price',p_max:'Max price',p_clear:'Clear',empty_range:'Nothing in your style in that price range right now. Try widening it or check “All steals”.',look_no:'I don’t like this combination',look_no_t:'Got it: we won’t combine them like that again. The pieces themselves aren’t marked as disliked.',look_save:'Save outfit',look_saved:'Outfit saved to Favourites. We’ll make more like it.',looks_saved_h:'Your outfits ({0})',pieces_saved_h:'Your favourite pieces',nav_home:'Home',empty_max:'Nothing in your style under {0} right now. Try another price or “All steals”.',tag_new:'New',tag_hot:'Super steal',tag_last:'Last size',tag_drop:'Down {0}',ord_ti:'For you',ord_desc:'Biggest discount',ord_low:'Lowest price',ord_new:'Newest first',max_any:'Any price',max_lt:'Up to {0}',new_h:'New this week ({0})',drop_msg:'{0} of your favourites have dropped in price since you hearted them.',drop_toast:'{0} of your favourites just dropped in price!',strip_h:'Steals for you',strip_all:'See all',strip_upto:'up to -{0}%',nofav:'Not for me',nofav_t:'Got it: we’ll show you less like this.',sw_h:'Love it or not?',sw_p:'Tap the heart if you like it and the broken heart if not. It sharpens your results a lot.',sw_yes:'Love it',sw_no:'Not for me',because:'Because you liked: {0}',more_you:'More for you',liked_t:'Saved. Showing you more like this.',for_you:'For you',all_sale:'All steals',for_you_n:'{0} pieces picked for your style ({1}). The more you use the heart, the sharper it gets.',for_you_none:'Take the style quiz in “My profile” or heart what you like, and you’ll only see your kind of pieces here.',tip_day:'Take a full-length photo in good light: we recognise your pieces and save them to your wardrobe. If one is missing, add it below.',g_h:'How to digitise your pieces so they outfit perfect',g1:'Take a photo of the piece: laid flat on the bed or floor, or hung on a plain wall, in good light with nothing around it.',g2:'Open it with Google Lens (in the Google app or Google Photos, “Lens” button; on iPhone also from the Google app).',g3:'Find your exact piece (or the closest one) in a store among the results, with the photo on a white background.',g4:'Press and hold that photo and choose “Save to Photos” (or take a screenshot and crop it).',g5:'Here, tap “Photo of the piece” and choose that image. We remove the background for you.',g6:'If Lens can’t find it, upload your own photo: the cut-out works best on a plain background in a different colour from the piece.',g_tip:'Easiest: upload what you wear day by day. And if you feel like it, do it by section: first all your jumpers, then all your trousers, then dresses, shoes, bags…',q_step:'Question {0} of {1}',q_skip:'Skip',q_next:'Next',q_end:'See my outfits',q_redo:'Retake the style quiz',q_start:'Take the style quiz',taste_h:'Your style',taste_is:'What suits you best right now: {0}',taste_none:'We don’t know your style yet. Take the quiz (1 minute) and heart what you like.',taste_how:'It adjusts itself with what you heart, your wardrobe and your inspiration photos.',c_photo:'Photo of the piece',c_cutting:'Cutting out…',c_photo_ok:'Photo ready ✓',c_addphoto:'Add photo',c_chphoto:'Change photo',sim_h:'Seen something you love?',sim_p:'Upload a photo of a piece or a outfit and we’ll find the closest match at the best price. We’ll also tell you if you already own something similar.',sim_cat:'What is it?',sim_btn:'Upload photo',sim_btn2:'Try another photo',sim_look:'Full outfit',sim_wait:'Searching…',sim_cols:'Colours I see: {0}',sim_opts:'5 quality options on sale',sim_few:'There are few pieces like this in your region right now; the catalogue grows this week.',sim_has:'You can buy a new one, but you already have something similar: {0}. Try it with what you own first.',sim_hasnt:'You have nothing like it in your wardrobe: this one really adds something.',sim_noc:'Add your pieces in Wardrobe (or with your daily photo) and I’ll tell you if you already own something similar.',sim_inv:'Better ways to spend on your wardrobe',sim_gap:'You have no {0} in your wardrobe. For your style ({1}), the best investment: {2}.',sim_few2:'You have few {0} ({1}). For your style ({2}), invest in: {3}.',sim_done:'Your wardrobe covers the basics. For your style ({0}), the next investment piece: {1}.',sim_gen:'You have no {0} in your wardrobe: it will get the most out of what you already own. Go for one good piece in a neutral colour.',sim_gen2:'You have few {0} ({1}): one good piece in a neutral colour will give you many more outfits.',sim_gen3:'Your wardrobe covers the basics: invest in one special piece you love that works with what you own.',sim_how:'I search by type of piece, colour and your style; I don’t recognise the exact garment in the photo.',nav_insp:'Inspiration',occ_l:'Occasion',sty_l:'Style',sty_todo:'My style',insp_h:'Your inspiration',insp_add:'Upload photos',insp_p:'',insp_n:'{0} photos',insp_saving:'Saving photos…',insp_saved:'Done: your palette and styles are updated.',insp_fail:'The photos couldn’t be saved ({0}). Try others or send a screenshot.',dna_h:'What your inspiration says',dna_pal:'Your palette',dna_sty:'Styles that fit you best',dna_empty:'Upload a few photos to discover your palette and styles.',sty_keys:'Key pieces',sty_auto:'Based on your style: {0}',nav_mirror:'Lookbook',nav_closet:'Wardrobe',mir_cta:'Today’s photo',mir_h:'Today’s photo',mir_p:'Take a mirror photo every day: your wardrobe and your outfit diary build themselves. Your photos never leave this device.',take:'Take or upload a photo',retake:'Change photo',wearing:'What are you wearing today?',wearing_p:'Tap the pieces you’re wearing. If one is new, add it below with its photo and it’s saved to your wardrobe.',name_ph:'Flared jeans',add:'Add',save_day:'Save the day',saved_day:'Saved to your diary.',need_photo:'Take the photo first.',streak:'{0}-day streak',streak1:'Day one of your streak',worn1:'Worn once',idea_h:'Idea for today',idea_need:'Add at least one top and one bottom, or a dress, to get ideas from your wardrobe.',idea_old:'Bring back {0}: you haven’t worn it in {1} days.',idea_new:'Wear {0} for the first time.',cal_h:'Your outfit diary',closet_h:'Your wardrobe',closet_empty:'Your wardrobe fills up with your daily photos. You can also add pieces here.',worn:'Worn {0} times',never:'Not worn yet',last:'Last worn {0} days ago',today_w:'Today',forgotten:'You haven’t worn these in over a month: {0}.',repeated:'You’ve repeated a lot this week: {0}.',remove:'Remove',sure:'Sure?',col_list:['Black','White','Cream','Beige','Camel','Brown','Grey','Blue','Denim','Green','Red','Pink','Burgundy','Print'],days:['M','T','W','T','F','S','S'],months:['January','February','March','April','May','June','July','August','September','October','November','December'],nav_looks:'Outfits',nav_sale:'Steals',nav_favs:'Favourites',nav_profile:'Profile',country:'Country',ann:'Luxury at your price',hero_h:'Outfits made for you',hero_p:'Designer pieces on sale at boutiques and stores that ship to your country, styled into ready-to-shop outfits.',see_looks:'See outfits',see_sale:'See the steals',moments_h:'Outfits for every moment',shuffle:'More combinations',sale_h:'Designer steals',sale_note:'Boutiques and stores in your region first. Prices and sizes may change: always check at the store.',show_all:'Also show what doesn’t fit',favs_h:'Your favourites',perf_h:'Your size and budget',perf_p:'Saved on this device (and in your account if you have one), so you only see pieces that work for you.',size_clothes:'Clothing size',size_jeans:'Jeans size',size_shoes:'Shoe size (EU)',max_p:'Maximum price per piece, in euros (empty = no limit)',save:'Save',footer:'Espejo · your style, quality pieces and the best sales in one place',disclosure:'Some links may be affiliate links: if you buy, Espejo may earn a small commission at no cost to you.',
cat_abrigo:'Coats',cat_chaqueta:'Blazers & jackets',cat_top:'Knits & tops',cat_bottom:'Trousers & jeans',cat_falda:'Skirts',cat_vestido:'Dresses',cat_calzado:'Shoes',cat_bolso:'Bags',cat_accesorio:'Accessories',all:'All',max_top:'Tops',not_set:'Not set',no_limit:'No limit',
occ_todo:'All',occ_cena:'Dinner',occ_oficina:'Office',occ_finde:'Weekend',occ_evento:'Event',
over_max:'Over your maximum',size_ok:'Your size {0} in stock',no_size:'Your size is gone',size_unk:'Size not confirmed',buy:'Buy',boutique:'Boutique',other_zone:'Doesn’t ship to your region',fav_add:'Save to favourites',
n_products:'{0} products',n_hidden:'· {0} hidden by size, price or region',n_items:'{0} pieces',empty_sale:'Nothing fits right now. Try removing filters in “My profile”.',empty_favs:'Tap the heart on a piece to save it here.',few:'There aren’t enough pieces in your region to build outfits yet. Come back soon: the catalogue updates every week.',saved_ok:'Saved. You now only see what works for you.',approx:'≈ €{0}',instore:'At the store: {0}',updated:'Updated {0}',
lk_titles:{cena:['Dinner with shine','Deep-toned evening','Table for two'],oficina:['Polished all week','Big meeting','Effortless office'],finde:['Slow weekend','Brunch and a stroll','Sunday best'],evento:['Perfect guest','Night to celebrate','All eyes on you'],todo:['Statement outfit','Easy elegance','Made to stand out']},
lk_dress:'The {1} {0} is the star piece: it needs little else.',lk_set:'Pair {0} with {1} for a balanced base.',lk_add:'Add {0} to finish the outfit.',lk_tip:{cena:'Wear your hair up and a gold piece of jewellery so the fabric shines.',oficina:'Tuck the top in and choose a structured bag.',finde:'Push the sleeves up and go for comfortable shoes with character.',evento:'Pick a bold lip and let the dress do the talking.',todo:'Keep accessories in one colour family for a clean finish.'}}};
let LANG=ls.get('espejo_lang',(navigator.language||'es').toLowerCase().startsWith('es')?'es':'en');if(!TX[LANG])LANG='es';
const t=(k,...a)=>{let s=(TX[LANG][k]??TX.es[k]??k);if(typeof s!=='string')return s;a.forEach((v,i)=>{s=s.replace('{'+i+'}',v)});return s};

/* ---------- países y tiendas ---------- */
const COUNTRIES=[['ES','España','Spain','eu'],['PT','Portugal','Portugal','eu'],['FR','Francia','France','eu'],['IT','Italia','Italy','eu'],['DE','Alemania','Germany','eu'],['NL','Países Bajos','Netherlands','eu'],['IE','Irlanda','Ireland','eu'],['GB','Reino Unido','United Kingdom','uk'],['US','Estados Unidos','United States','us'],['MX','México','Mexico','latam'],['CO','Colombia','Colombia','latam'],['PA','Panamá','Panama','latam'],['AR','Argentina','Argentina','latam'],['CL','Chile','Chile','latam'],['AU','Australia','Australia','au'],['AE','Emiratos Árabes','UAE','me']];
const TZ={'Europe/Madrid':'ES','Atlantic/Canary':'ES','Europe/Lisbon':'PT','Europe/Paris':'FR','Europe/Rome':'IT','Europe/Berlin':'DE','Europe/Amsterdam':'NL','Europe/Dublin':'IE','Europe/London':'GB','America/Mexico_City':'MX','America/Bogota':'CO','America/Panama':'PA','America/Santiago':'CL','Asia/Dubai':'AE'};
function guessCC(){let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
  if(TZ[z])return TZ[z];if(z.startsWith('America/Argentina'))return'AR';if(z.startsWith('Australia/'))return'AU';if(/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix)/.test(z))return'US';
  const r=(navigator.language||'').split('-')[1];return r&&COUNTRIES.some(c=>c[0]===r.toUpperCase())?r.toUpperCase():'ES'}
let CC=ls.get('espejo_cc',null)||guessCC();window.ESPEJO_COUNTRIES=COUNTRIES;window.espejoCC=()=>CC;
const regionOf=cc=>(COUNTRIES.find(c=>c[0]===cc)||[0,0,0,'g'])[3];
const STORES={'the outnet':'g','net-a-porter':'g','mytheresa':'g','farfetch':'g','ssense':'g','moda operandi':'g','revolve':'g','fwrd':'g','shopbop':'g','yoox':'g','luisaviaroma':'g','cettire':'g','giglio':'g','italist':'g','coltorti':'g','eraldo':'g','zalando':'eu','arnotts':'eu','flannels':'uk','selfridges':'uk','harvey nichols':'uk','browns':'uk','liberty london':'uk','bloomingdale\'s':'us','saks fifth avenue':'us','neiman marcus':'us','nordstrom':'us','shop simon':'us','garmentory':'us','david jones':'au','the iconic':'au'};
function storeScore(o){const r=o.region||STORES[String(o.tienda||'').toLowerCase()],me=regionOf(CC);if(!r)return 2;if(r===me)return 0;if(r==='g')return 1;if((r==='uk'&&me==='eu')||(r==='eu'&&me==='uk'))return 1.5;return 3}
const inZone=o=>storeScore(o)<3;
function localize(u){const cc=CC.toLowerCase();try{const x=new URL(u),h=x.hostname;
  if(/theoutnet\.com|net-a-porter\.com|ssense\.com/.test(h))x.pathname=x.pathname.replace(/^\/[a-z]{2}-[a-z]{2}\//,'/en-'+cc+'/');
  else if(/mytheresa\.com/.test(h))x.pathname=x.pathname.replace(/^\/(euro|[a-z]{2})\/(en|de|es|fr|it)\//,'/'+cc+'/en/');
  else if(/yoox\.com|farfetch\.com/.test(h))x.pathname=x.pathname.replace(/^\/[a-z]{2}\//,'/'+cc+'/');
  return x.toString()}catch(e){return u}}
const buyUrl=p=>p.own?'#armario':p.linkVerificado&&okUrl(p.link)?localize(p.link):'https://www.google.com/search?q='+encodeURIComponent(p.q||((p.marca||'')+' '+(p.nombreEn||p.nombre)))+'&gl='+CC.toLowerCase()+'&hl='+LANG;

/* ---------- perfil ---------- */
const SIZES={ropa:['XXS','XS','S','M','L','XL','XXL'],vaquero:['23','24','25','26','27','28','29','30','31','32','33','34'],calzado:['35','36','37','38','39','40','41','42']};

/* ---------- tallas: cada tienda usa su sistema; se pasan todas al mismo (letras, cintura de vaquero, número europeo) ---------- */
const R_EU={XXS:32,XS:34,S:36,M:38,L:40,XL:42,XXL:44},R_US={XXS:'00',XS:'0–2',S:'4–6',M:'8–10',L:'12–14',XL:'16',XXL:'18'},R_UK={XXS:4,XS:6,S:8,M:10,L:12,XL:14,XXL:16};
const W_EU={23:32,24:32,25:34,26:34,27:36,28:38,29:38,30:40,31:40,32:42,33:42,34:44};
const S_US={35:5,36:6,37:6.5,38:7.5,39:8.5,40:9,41:10,42:11},S_UK={35:2.5,36:3,37:4,38:5,39:6,40:7,41:8,42:9};
function normSize(k,raw,list){let v=String(raw).toUpperCase().replace(',','.').trim();if(/TALLA|ONE|UNI|^OS$/.test(v))return 'ANY';
  const m=v.match(/^(US|UK|FR|EU|IT|DE|ES)?\s*([0-9.]+|[XSML]+|XXS|XXL)\s*F?$/);if(!m)return v;const sys=m[1]||'',n=m[2];
  if(k==='calzado'){let x=parseFloat(n);if(isNaN(x))return v;if(sys==='US')x=+Object.keys(S_US).find(e=>S_US[e]>=x)||x+30;else if(sys==='UK')x=+Object.keys(S_UK).find(e=>S_UK[e]>=x)||x+33;return String(Math.round(x-.01))}
  if(/^[XSML]+$/.test(n)||n==='XXS'||n==='XXL')return n;
  const x=parseFloat(n);if(isNaN(x))return v;
  if(k==='vaquero'){if(x<=34&&!sys)return String(x);const eu=sys==='IT'?x-4:x;const w=Object.keys(W_EU).find(w=>W_EU[w]>=eu);return w||v}
  const L=['XXS','XS','S','M','L','XL','XXL'];
  if(sys==='IT')return L[Math.max(0,Math.min(6,Math.round((x-36)/2)))];
  if(sys==='FR'||sys==='EU'||sys==='DE'||sys==='ES'||(!sys&&x>=30))return L[Math.max(0,Math.min(6,Math.round((x-32)/2)))];
  if(sys==='UK')return L[Math.max(0,Math.min(6,Math.round((x-4)/2)))];
  /* tallas pequeñas sin sistema: si la tienda usa 0-1-2-3 (como Zimmermann) es su escala propia; si no, talla US */
  const brand=(list||[]).some(t=>/^[13]$/.test(String(t).trim()));
  if(brand)return L[Math.max(0,Math.min(6,Math.round(x)+1))];
  if(v==='00'||x===0&&n.length===2)return 'XXS';return L[Math.max(0,Math.min(6,Math.ceil(x/4)+1))]}
const usView=()=>CC==='US';
function sizeLabel(k,v){if(!v)return '';if(k==='ropa')return usView()?`US ${R_US[v]} (${v} · EU ${R_EU[v]})`:`${v} (EU ${R_EU[v]} · US ${R_US[v]})`;
  if(k==='vaquero')return `${v} (EU ${W_EU[v]||'?'})`;
  if(k==='calzado')return usView()?`US ${S_US[v]} (EU ${v})`:`${v} (US ${S_US[v]} · UK ${S_UK[v]})`;return v}
const CATK=['vestido','top','bottom','falda','chaqueta','abrigo','calzado','bolso','accesorio'];
/* faldas: categoría propia (las del catálogo antiguo venían como «bottom») */
const fixCat=p=>{const n=(p.nombre||'')+' '+(p.nombreEn||'');if(p.categoria==='bottom'&&/falda|skirt|skort/i.test(n))p.categoria='falda';if((p.categoria==='abrigo'||p.categoria==='top')&&/blazer|americana|chaqueta|cazadora|jacket|bomber|chaleco|gilet|vest\b/i.test(n)&&!/abrigo|coat|gabardina|trench|parka|plumas/i.test(n))p.categoria='chaqueta';return p};
let perf=ls.get('espejo_perfil',{tallas:{},max:{}}),favs=new Set(ls.get('espejo_favs',[])),nogusta=new Set(ls.get('espejo_nogusta',[])),favPrecio=ls.get('espejo_favprecio',{}),looksFav=ls.get('espejo_looksfav',[]),looksNo=ls.get('espejo_looksno',[]),vistos=ls.get('espejo_vistos',null),sOrd='ti',sMax=0,sMinE=0,pMin=0,pMax=0,all=[],updated='',occ='todo',seed=1,fCat='todo',oAll=false,sMode='ti';
const sizeKey=o=>o.categoria==='calzado'?'calzado':o.categoria==='bottom'&&o.tipoTalla==='vaquero'?'vaquero':['bolso','accesorio'].includes(o.categoria)?null:'ropa';
function fits(o){const mx=Number(perf.max&&perf.max[o.categoria]),pe=Number(o.precioEUR);
  if(mx>0&&pe>0&&pe>mx)return{ok:false,note:t('over_max')};
  const k=sizeKey(o),mine=k?mySizes(k):[];if(!mine.length)return{ok:true,note:''};
  const av=Array.isArray(o.tallas)?o.tallas.map(x=>normSize(k,x,o.tallas)):[];
  if(av.includes('ANY'))return{ok:true,note:''};
  if(av.length){const hit=mine.filter(x=>av.includes(String(x).toUpperCase()));return hit.length?{ok:true,note:t('size_ok',hit.map(x=>sizeLabel(k,x)).join(', '))}:{ok:false,note:t('no_size')}}
  return{ok:true,note:t('size_unk')}}
const disc=o=>{const m=String(o.descuento||'').match(/(\d+)/);return m?+m[1]:0};
let PS={};const sorted=()=>{PS={};all.forEach(p=>{try{PS[p.id]=personal(p)}catch(e){PS[p.id]=0}});const first=[...all].sort((a,b)=>(PS[b.id]-PS[a.id])||disc(b)-disc(a)),seen={};first.forEach(p=>{const k=p.marca;seen[k]=(seen[k]||0)+1;PS[p.id]-=(seen[k]-1)*.8});/* variedad de marcas */
  const K=p=>PS[p.id]-storeScore(p)*.6+(p.boutique?.3:0)+disc(p)/400;return [...all].sort((a,b)=>K(b)-K(a))};
const visible=()=>sorted().filter(o=>inZone(o)&&fits(o).ok);
const nm=p=>(LANG==='en'&&p.nombreEn)||p.nombre||'';

/* ---------- piezas visuales ---------- */
const COLORS=[[/negr|black/i,'#1e1e1e'],[/chocolat|marr|brown/i,'#5c3d2e'],[/camel|co[ñn]ac|tan|caramel/i,'#a87444'],[/crema|marfil|ivory|beige|cream|ecru/i,'#e4d9c6'],[/azul|denim|blue/i,'#35507a'],[/gris|grey|gray/i,'#8c8c8c'],[/verde|green/i,'#3e5a3f'],[/blanc|white/i,'#efede7'],[/burdeos|vino|burgundy/i,'#5f1f2b']];
const colorOf=c=>{for(const[r,h]of COLORS)if(r.test(c||''))return h;return'#a39181'};
const light=h=>{const n=parseInt(h.slice(1),16);return((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000>150};
function pic(p){if(okUrl(p.img))return `<img src="${esc(p.img)}" alt="${esc(nm(p))}" loading="lazy" referrerpolicy="no-referrer">`;const c=colorOf(p.color);
  return `<div class="tile" style="background:${c};color:${light(c)?'#111':'#fff'}">${esc(p.marca)}<small>${esc(nm(p))}</small></div>`}
/* moneda del país elegido: tipos aproximados, actualizados con el BCE (frankfurter.app) cuando se puede */
const CUR={GB:'GBP',US:'USD',MX:'MXN',CO:'COP',PA:'USD',AR:'ARS',CL:'CLP',AU:'AUD',AE:'AED'};
let RATE=Object.assign({EUR:1,USD:1.08,GBP:.85,MXN:19.5,COP:4400,ARS:1300,CLP:1020,AUD:1.65,AED:3.97},ls.get('espejo_tipos',{}));
fetch('https://api.frankfurter.app/latest?from=EUR&to=USD,GBP,MXN,AUD').then(r=>r.json()).then(d=>{if(d&&d.rates){Object.assign(RATE,d.rates);ls.set('espejo_tipos',d.rates);render()}}).catch(()=>{});
const curOf=()=>CUR[CC]||'EUR';
const money=eur=>{const c=curOf();try{return new Intl.NumberFormat(LANG==='en'?'en-GB':'es-ES',{style:'currency',currency:c,maximumFractionDigits:0}).format(eur*(RATE[c]||1))}catch(e){return Math.round(eur)+' €'}};
const pctOf=p=>parseInt(String(p.descuento||'').replace(/\D/g,''))||0;
const storeCur=p=>/€/.test(p.precio||'')?'EUR':/£/.test(p.precio||'')?'GBP':/CHF/.test(p.precio||'')?'CHF':/A\$|AU\$/.test(p.precio||'')?'AUD':/\$/.test(p.precio||'')?'USD':'';
/* precio real de la tienda en tu país (cuando la tienda tiene precios distintos por zona), no una simple conversión */
const GRP={ES:'eu',PT:'eu',FR:'eu',IT:'eu',DE:'eu',NL:'eu',IE:'eu',GB:'uk',US:'us',MX:'latam',CO:'latam',PA:'latam',AR:'latam',CL:'latam',AU:'au',AE:'me'};
const localPrice=p=>{const m=p.precios;if(!m)return null;return m[CC.toLowerCase()]||m[GRP[CC]]||null};
const priceHtml=p=>{const lp=localPrice(p);if(lp&&lp.precio)return `<span class="price">${lp.antes?`<s>${esc(lp.antes)}</s>`:''}<span class="now">${esc(lp.precio)}</span></span><span class="brand">${esc(t('local_price'))}</span>`;const e=Number(p.precioEUR);if(!(e>0))return `<span class="price">${p.precioAntes?`<s>${esc(p.precioAntes)}</s>`:''}<span class="now">${esc(p.precio||'')}</span></span>`;
  const d=pctOf(p),antes=d>0&&d<100?e/(1-d/100):0,same=storeCur(p)===curOf();
  return `<span class="price">${same&&p.precioAntes?`<s>${esc(p.precioAntes)}</s>`:antes?`<s>${money(antes)}</s>`:''}<span class="now">${same?esc(p.precio):(storeCur(p)?'≈ ':'')+money(e)}</span></span>${same?'':`<span class="brand">${esc(t('instore',p.precio))}</span>`}`};
const broken='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 7.4l-1.6 3.4 2.6 1.6-1.6 3.6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const heart='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';

/* novedades, bajadas de precio, últimas tallas y chollos */
const isNew=p=>{if(p.alta)return (Date.now()-new Date(p.alta))/864e5<=7;const d=vistos&&vistos[p.id];return !!d&&d!==vistos._primera&&(Date.now()-new Date(d))/864e5<=7};
const drop=p=>{const was=favPrecio[p.id],now=Number(p.precioEUR);return favs.has(p.id)&&was&&now&&now<was-0.5?Math.round(was-now):0};
const lastSize=p=>Array.isArray(p.tallas)&&p.tallas.length===1;
const chollo=p=>disc(p)>=70;
function tags(p){const out=[];const d=drop(p);if(d)out.push(['drop',t('tag_drop',money(d))]);if(isNew(p))out.push(['new',t('tag_new')]);if(chollo(p))out.push(['hot',t('tag_hot')]);if(lastSize(p))out.push(['last',t('tag_last')]);
  return out.length?`<span class="tags">${out.slice(0,2).map(([c,x])=>`<span class="tag ${c}">${esc(x)}</span>`).join('')}</span>`:''}
function card(p){const u=buyUrl(p),f=fits(p);return `<div class="card">${p.descuento?`<span class="badge">${esc(String(p.descuento).split(' ')[0])}</span>`:''}<button type="button" class="fav" data-fav="${esc(p.id)}" aria-pressed="${favs.has(p.id)}" aria-label="${esc(t('fav_add'))}">${heart}</button><button type="button" class="nofav" data-nofav="${esc(p.id)}" aria-pressed="${nogusta.has(p.id)}" aria-label="${esc(t('nofav'))}">${broken}</button><a class="ph" href="${esc(u)}" target="_blank" rel="noopener sponsored">${pic(p)}${tags(p)}</a><span class="brand">${esc(p.marca)} · ${esc(p.tienda)}${p.boutique?' · '+esc(t('boutique')):''}${!inZone(p)?' · '+esc(t('other_zone')):''}</span><span>${esc(nm(p))}</span>${priceHtml(p)}${f.note?`<span class="brand">${esc(f.note)}</span>`:''}<a class="lnk" href="${esc(u)}" target="_blank" rel="noopener sponsored">${t('buy')}</a></div>`}
const W={top:1.1,vestido:2.3,bottom:1.8,falda:1.5,abrigo:1.35,bolso:.95,calzado:.8,accesorio:.55};
function collage(pz){/* composición fija tipo revista: la prenda principal grande a la izquierda, complementos más pequeños a la derecha */
  const g=c=>pz.find(p=>p.categoria===c),dr=g('vestido'),tp=g('top'),bt=g('bottom')||g('falda'),co=g('abrigo')||g('chaqueta'),sh=g('calzado'),bg=g('bolso'),ac=g('accesorio'),S=[];
  if(dr)S.push([dr,3,4,50,92]);else{if(tp)S.push([tp,3,3,50,46]);if(bt)S.push([bt,8,47,42,51])}
  if(co){S.push([co,56,3,41,44]);if(bg)S.push([bg,58,49,25,24]);if(ac)S.push([ac,84,51,14,18])}else{if(bg)S.push([bg,58,8,36,36]);if(ac)S.push([ac,60,47,22,20])}
  if(sh)S.push([sh,57,73,40,24]);
  const pc=([p,l,tt,w,h])=>p.gone?`<span class="pc" style="left:${l}%;top:${tt}%;width:${w}%;height:${h}%" title="${esc(nm(p)+' · '+t('gone_pc'))}">${pic(p)}</span>`:`<a class="pc" style="left:${l}%;top:${tt}%;width:${w}%;height:${h}%" href="${esc(buyUrl(p))}" target="_blank" rel="noopener sponsored" title="${esc(nm(p))}">${pic(p)}</a>`;
  return `<div class="board">${S.map(pc).join('')}</div>`}


/* ---------- 10 estilos: qué los identifica (tejidos, formas, colores y marcas afines) ---------- */
const STYLES=[
 {id:'boho',es:'Boho chic',en:'Boho chic',d_es:'Libre y artesanal: ganchillo, flecos, ante, volantes y estampados florales o paisley en tonos tierra.',d_en:'Free-spirited and crafted: crochet, fringe, suede, ruffles and floral or paisley prints in earthy tones.',k_es:'Vestido largo vaporoso, ganchillo, bolso de ante, botas, joyas doradas',k_en:'Flowy maxi dress, crochet, suede bag, boots, gold jewellery',kw:/ganchillo|crochet|fleco|fringe|ante|suede|volante|ruffl|paisley|bordad|embroider|lino|linen|tiered|capas|maxi|largo|kaft/i,br:/ulla johnson|zimmermann|farm rio|isabel marant|agua by|cult gaia|mara hoffman|rococo|loveshack|rachel comey/i,col:['earth','warm']},
 {id:'quiet',es:'Quiet luxury',en:'Quiet luxury',d_es:'Lujo silencioso: prendas de inversión, cortes limpios, cachemir, lana y sastrería en neutros sin logos.',d_en:'Stealth wealth: investment pieces, clean cuts, cashmere, wool and tailoring in logo-free neutrals.',k_es:'Jersey de cachemir, pantalón de pinzas, abrigo de lana, mocasines, bolso estructurado',k_en:'Cashmere jumper, tailored trousers, wool coat, loafers, structured bag',kw:/cachemir|cashmere|lana|wool|crep[eé]|crepe|sastr|tailor|pinzas|camel|abrigo|coat|punto fino|merino|cuello alto|turtleneck/i,br:/vince|frame|by malene|reiss|la doublej|bassike|ba&sh|iro|the kooples|claudie/i,col:['neutral','dark']},
 {id:'western',es:'Western',en:'Western',d_es:'Inspiración vaquera: botas camperas, ante, flecos, cinturones con hebilla y denim en marrones y camel.',d_en:'Cowgirl-inspired: cowboy boots, suede, fringe, statement belts and denim in browns and camel.',k_es:'Botas camperas, cinturón western, chaleco de ante o borrego, vaquero acampanado',k_en:'Cowboy boots, western belt, suede or shearling vest, flared jeans',kw:/camper|cowboy|western|ante|suede|fleco|fringe|borrego|shearling|vaquero|jeans|denim|cintur|belt|botas|boot/i,br:/isabel marant|ganni|agolde|paris texas|staud|levi/i,col:['earth','warm']},
 {id:'romantic',es:'Romántico',en:'Romantic',d_es:'Femenino y delicado: encaje, lazos, volantes, perlas y flores en tonos suaves como crema, rosa y celeste.',d_en:'Feminine and delicate: lace, bows, ruffles, pearls and florals in soft tones like cream, pink and pale blue.',k_es:'Vestido de encaje, lazos, blusa con volantes, bailarinas, bolso pequeño',k_en:'Lace dress, bows, ruffled blouse, ballet flats, small bag',kw:/encaje|lace|lazo|bow|volante|ruffl|perla|pearl|flor|floral|tafet|taffeta|tul|tulle|organza|bordado|broderie/i,br:/self-portrait|loveshack|for love|zimmermann|ulla johnson|shoshanna|kika vargas|erdem|sau lee/i,col:['pastel','light']},
 {id:'paris',es:'Parisino',en:'Parisian',d_es:'Chic sin esfuerzo: básicos de calidad bien cortados, mezcla de prendas formales e informales y neutros con un toque de rojo o rayas.',d_en:'Effortless chic: well-cut quality basics, high-low mixing and neutrals with a hint of red or stripes.',k_es:'Gabardina, vaquero recto, camisa, jersey, bailarinas, vestido negro midi',k_en:'Trench coat, straight jeans, shirt, jumper, ballet flats, black midi dress',kw:/gabardina|trench|recto|straight|camisa|shirt|jersey|sweater|punto|knit|bailarina|ballet|midi|rayas|stripe|blazer/i,br:/ba&sh|claudie|iro|the kooples|ikks|jacquemus|frame|mother|reformation/i,col:['neutral','dark','red']},
 {id:'riviera',es:'Mediterráneo',en:'Riviera',d_es:'Verano europeo: lino y algodón, siluetas fluidas, rayas, kaftanes y colores de costa: blanco, azul y terracota.',d_en:'European summer: linen and cotton, fluid silhouettes, stripes, kaftans and coastal colours: white, blue and terracotta.',k_es:'Vestido de lino, conjunto de dos piezas, kaftán, sandalias, cesta, pañuelo de seda',k_en:'Linen dress, co-ord set, kaftan, sandals, basket bag, silk scarf',kw:/lino|linen|algod|cotton|popel|poplin|kaft|rayas|stripe|sandal|cesta|basket|ramie|gauze|gasa/i,br:/jacquemus|zimmermann|agua by|faithfull|cult gaia|farm rio|120% lino|ba&sh/i,col:['light','blue','warm']},
 {id:'minimal',es:'Minimalista',en:'Minimalist',d_es:'Menos es más: líneas limpias, monocromo, tejidos lisos y sin estampados, en negro, blanco y gris.',d_en:'Less is more: clean lines, monochrome, plain fabrics and no prints, in black, white and grey.',k_es:'Vestido lencero liso, pantalón recto, camiseta blanca, punto fino, bolso sencillo',k_en:'Plain slip dress, straight trousers, white tee, fine knit, simple bag',kw:/liso|plain|crep[eé]|crepe|punto|knit|recto|straight|slip|lencer|negro|black|blanco|white|minimal|drapead|draped/i,br:/vince|bassike|dion lee|frame|by malene|common hours|paris georgia|christopher esber/i,col:['dark','light','neutral']},
 {id:'glam',es:'Glam de noche',en:'Evening glam',d_es:'Para brillar: lentejuelas, satén, terciopelo, metalizados y cristales en siluetas ajustadas o vestidos largos.',d_en:'Made to shine: sequins, satin, velvet, metallics and crystals in sleek silhouettes or gowns.',k_es:'Vestido de lentejuelas o satén, terciopelo, sandalias de tacón, clutch joya',k_en:'Sequin or satin dress, velvet, heeled sandals, jewelled clutch',kw:/lentejuela|sequin|sat[eé]n|satin|terciopelo|velvet|metal|lam[eé]|crystal|cristal|brillo|glitter|gown|clutch|seda|silk/i,br:/self-portrait|staud|herv[eé] l[eé]ger|ronny kobo|mugler|christian cowan|cult gaia|halston|magda butrym|meshki|alamour|black halo/i,col:['dark','jewel','metal']},
 {id:'tropical',es:'Tropical colorido',en:'Colourful tropical',d_es:'Maximalismo alegre: estampados vivos, flores tropicales, colores saturados y mezcla sin miedo.',d_en:'Joyful maximalism: bold prints, tropical florals, saturated colours and fearless mixing.',k_es:'Vestido estampado, conjunto de colores, rafia, sandalias, accesorios llamativos',k_en:'Printed dress, colourful set, raffia, sandals, statement accessories',kw:/estampad|print|tropical|flor|floral|color|colour|multi|crep[eé] de china|crepe de chine|jacquard|rafia|raffia/i,br:/farm rio|agua by|silvia tcherassi|patbo|kika vargas|no pise|bronx and banco|andr[eé]s ot[aá]lora|johanna|banjanan|celia b/i,col:['bright','warm']},
 {id:'sporty',es:'Sporty chic',en:'Sporty chic',d_es:'Deportivo elevado: prendas cómodas de calidad (sudadera, chándal, vaquero baggy, tank top) con piezas pulidas.',d_en:'Elevated athleisure: quality comfy pieces (sweatshirt, tracksuit, baggy jeans, tank top) with polished touches.',k_es:'Sudadera, vaquero baggy, camiseta de tirantes, zapatillas, gorra, gafas de sol',k_en:'Sweatshirt, baggy jeans, tank top, sneakers, cap, sunglasses',kw:/sudadera|sweatshirt|hoodie|ch[aá]ndal|track|baggy|tank|tirantes|zapatilla|sneaker|algod|cotton|jogger|deport|sport/i,br:/sporty & rich|gcds|agolde|ganni|coperni|perfect moment|goldbergh|danielle guizio|levi/i,col:['neutral','light']}];
const sName=s=>LANG==='en'?s.en:s.es;
/* familias de color */
const FAM={earth:['marr','brown','camel','co[ñn]ac','tan','terracota','caramel','chocolate','ocre','mostaza','khaki','caqui'],warm:['naranja','orange','rojo','red','amarill','yellow','terracota','coral'],neutral:['crema','cream','beige','camel','marfil','ivory','gris','grey','gray','arena','sand','blanco','white','negro','black'],dark:['negro','black','marino','navy','chocolate','burdeos','burgundy'],light:['blanco','white','crema','cream','marfil','ivory','celeste','pale'],pastel:['rosa','pink','lila','lilac','celeste','crema','cream','melocot','peach','verde agua','mint'],blue:['azul','blue','denim','marino','navy','celeste'],red:['rojo','red','burdeos'],jewel:['esmeralda','emerald','burdeos','burgundy','zafiro','sapphire','morado','purple','verde','green'],metal:['plata','silver','oro','gold','metal'],bright:['rosa','pink','naranja','orange','amarill','yellow','verde','green','multi','tropical','fucsia','turquesa']};
const famOf=txt=>Object.keys(FAM).filter(f=>FAM[f].some(w=>new RegExp(w,'i').test(txt||'')));
/* paleta de la inspiración (colores dominantes de las fotos) */
let insp=ls.get('espejo_insp',[]),pal=ls.get('espejo_paleta',[]),sty='todo';
function rgbFam([r,g,b]){const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/510,sat=mx===mn?0:(mx-mn)/(255-Math.abs(mx+mn-255));let h=0;if(mx!==mn){h=mx===r?((g-b)/(mx-mn))%6:mx===g?(b-r)/(mx-mn)+2:(r-g)/(mx-mn)+4;h*=60;if(h<0)h+=360}
  const f=[];if(l<.2)f.push('dark');if(l>.85)f.push('light');if(sat<.18&&l>=.2&&l<=.85)f.push('neutral');
  if(sat>=.18){if(h<45||h>340)f.push(l<.45?'earth':'warm');if(h>=20&&h<50&&l<.6)f.push('earth');if(h>=190&&h<250)f.push('blue');if(h>=280&&h<340)f.push(l>.65?'pastel':'jewel');if(h>=90&&h<170)f.push(l<.4?'jewel':'bright');if(sat>.55&&l>.35&&l<.75)f.push('bright');if(l>.7)f.push('pastel');if((h<15||h>345)&&sat>.5)f.push('red')}
  return f}
async function paletteOf(blob){const bm=await decodeImg(blob);const c=document.createElement('canvas');c.width=48;c.height=64;const g=c.getContext('2d');g.drawImage(bm,0,0,48,64);const d=g.getImageData(0,0,48,64).data,bk={};
  for(let i=0;i<d.length;i+=4){const k=(d[i]>>5)+'-'+(d[i+1]>>5)+'-'+(d[i+2]>>5);(bk[k]=bk[k]||{n:0,r:0,g:0,b:0}).n++;bk[k].r+=d[i];bk[k].g+=d[i+1];bk[k].b+=d[i+2]}
  return Object.values(bk).sort((a,b)=>b.n-a.n).slice(0,6).map(o=>({c:[Math.round(o.r/o.n),Math.round(o.g/o.n),Math.round(o.b/o.n)],w:o.n}))}
function buildDNA(all){const m={};all.forEach(x=>{const k=x.c.map(v=>v>>4).join('-');(m[k]=m[k]||{c:x.c,w:0}).w+=x.w});pal=Object.values(m).sort((a,b)=>b.w-a.w).slice(0,8);ls.set('espejo_paleta',pal)}
function famWeights(){const w={};let tot=0;pal.forEach(p=>{rgbFam(p.c).forEach(f=>{w[f]=(w[f]||0)+p.w;tot+=p.w})});Object.keys(w).forEach(k=>w[k]/=tot||1);return w}
function styleRank(){const fw=famWeights();return STYLES.map(s=>({s,v:s.col.reduce((a,f)=>a+(fw[f]||0),0)})).sort((a,b)=>b.v-a.v)}
const hex=c=>'#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
function itemScore(p,st){let v=0;const txt=(p.nombre||'')+' '+(p.nombreEn||'')+' '+(p.q||'');const fam=famOf(p.color+' '+txt);
  if(!st){let v=personal(p);return v}
  const list=[st];
  list.forEach((s,i)=>{const wgt=st?1:(3-i)/3;if(s.kw.test(txt))v+=2*wgt;if(s.br.test(p.marca||''))v+=2*wgt;if(fam.some(f=>s.col.includes(f)))v+=wgt});
  if(pal.length){const fw=famWeights();fam.forEach(f=>{v+=(fw[f]||0)*2})}return v}
async function renderInsp(){$('#inspCount').textContent=insp.length?t('insp_n',insp.length):'';
  const ranks=styleRank();
  $('#dna').innerHTML=pal.length?`<h3 style="font-size:26px">${t('dna_h')}</h3><p class="small" style="margin-top:8px">${t('dna_pal')}</p><div class="pal">${pal.map(p=>`<span style="background:${hex(p.c)}"></span>`).join('')}</div><p class="small">${t('dna_sty')}: <b style="color:var(--ink)">${ranks.slice(0,3).map(x=>esc(sName(x.s))).join(' · ')}</b></p>`:`<p class="small">${t('dna_empty')}</p>`;
  const g=$('#inspGrid');g.innerHTML=insp.map(id=>`<div data-iid="${id}"><button type="button" data-idel="${id}" aria-label="${esc(t('remove'))}">×</button></div>`).join('');
  for(const id of insp){const u=await photoUrl('i_'+id);const cell=g.querySelector(`[data-iid="${id}"]`);if(u&&cell)cell.insertAdjacentHTML('afterbegin',`<img src="${u}" alt="">`)}}
async function rebuildDNA(){const all=[];for(const id of insp){const b=await getPhoto('i_'+id);if(b){try{(await paletteOf(b)).forEach(x=>all.push(x))}catch(e){}}}buildDNA(all)}
function renderStyleUI(){chips($('#styChips'),[['todo',t('sty_todo')],...STYLES.map(s=>[s.id,sName(s)])],sty,'data-sty');
  const s=STYLES.find(x=>x.id===sty);
  $('#styCard').innerHTML=s?`<h3>${esc(sName(s))}</h3><p>${esc(LANG==='en'?s.d_en:s.d_es)}</p><p class="small" style="margin:6px 0 0"><b style="color:var(--ink)">${t('sty_keys')}:</b> ${esc(LANG==='en'?s.k_en:s.k_es)}</p>`:(topTaste(3).length?`<p class="small" style="margin:0">${t('sty_auto',topTaste(3).map(sName).join(', '))}</p>`:'')}


/* ---------- gusto personal: test inicial + me gusta + armario + inspiración ---------- */
let gusto=ls.get('espejo_gusto',{s:{},c:{},q:false});const saveG=()=>ls.set('espejo_gusto',gusto);
const QUIZ=[
 {id:'pz',multi:3,es:'¿Qué prendas te pondrías ya mismo? (elige hasta 3)',en:'Which pieces would you wear right now? (pick up to 3)',o:[
  ['boho','Vestido largo vaporoso','Flowy maxi dress'],['quiet','Jersey de cachemir camel','Camel cashmere jumper'],['western','Botas camperas','Cowboy boots'],['romantic','Blusa con volantes y lazo','Ruffled blouse with a bow'],['paris','Gabardina y vaquero recto','Trench coat and straight jeans'],['riviera','Conjunto de lino','Linen co-ord'],['minimal','Vestido negro liso','Plain black dress'],['glam','Vestido de lentejuelas','Sequin dress'],['tropical','Vestido estampado de colores','Colourful printed dress'],['sporty','Sudadera y zapatillas','Sweatshirt and sneakers']]},
 {id:'col',multi:3,es:'¿Qué colores llevas más? (hasta 3)',en:'Which colours do you wear most? (up to 3)',o:[
  ['neutral','Neutros: crema, beige, camel','Neutrals: cream, beige, camel'],['dark','Negro y blanco','Black and white'],['earth','Tierra: marrón, terracota','Earth: brown, terracotta'],['pastel','Pastel: rosa, celeste','Pastels: pink, pale blue'],['bright','Colores vivos','Bright colours'],['blue','Azules y denim','Blues and denim']]},
 {id:'vibe',multi:1,es:'¿Cómo te gusta sentirte con lo que llevas?',en:'How do you like to feel in your clothes?',o:[
  ['quiet,minimal,paris','Elegante sin esfuerzo','Effortlessly elegant'],['boho,riviera,western','Libre y relajada','Free and relaxed'],['romantic,glam','Femenina y especial','Feminine and special'],['tropical,glam,sporty','Llamativa, que se me vea','Bold, noticed'],['sporty,minimal','Cómoda ante todo','Comfortable first']]},
 {id:'occ',multi:1,es:'¿Para qué buscas looks sobre todo?',en:'What do you mostly need looks for?',o:[
  ['oficina','Trabajo o clase','Work or class'],['finde','Fines de semana','Weekends'],['cena','Cenas y planes','Dinners and plans'],['evento','Eventos y bodas','Events and weddings']]}];
const COLSTY={neutral:['quiet','paris','minimal'],dark:['minimal','paris','glam'],earth:['boho','western'],pastel:['romantic'],bright:['tropical'],blue:['riviera','paris']};
let qStep=0,qAns={},swL=[],swI=0;
function buildSwipe(){const pool=sorted().filter(p=>inZone(p)&&okUrl(p.img)),out=[];
  STYLES.forEach(st=>{const c=pool.filter(p=>!out.includes(p)&&(st.br.test(p.marca||'')||st.kw.test((p.nombre||'')+' '+(p.nombreEn||'')))).sort((a,b)=>(matchStyles(a).length-matchStyles(b).length)||((a.foto==='modelo')-(b.foto==='modelo')))[0];if(c)out.push(c)});
  return out.slice(0,10)}
function renderQuiz(){const box=$('#quiz');if(!box)return;
  if(qStep===QUIZ.length){const p=swL[swI];if(!p){finishQuiz();return}
    box.innerHTML=`<div class="qcard"><p class="small">${t('q_step',QUIZ.length+1,QUIZ.length+1)} · ${swI+1}/${swL.length}</p><h2>${t('sw_h')}</h2><p class="small">${t('sw_p')}</p><div class="swimg">${pic(p)}</div><p style="margin:8px 0 0">${esc(nm(p))}</p><p class="small" style="margin:2px 0 0">${esc(p.marca)}</p><div class="qnav"><button type="button" class="ol sm" data-sw="-1">${broken} ${t('sw_no')}</button><button type="button" class="sm" data-sw="1">${heart} ${t('sw_yes')}</button></div><p style="text-align:center;margin:12px 0 0"><button type="button" class="ol sm" data-qskip2="1">${t('q_end')}</button></p></div>`;box.hidden=false;return}
  const q=QUIZ[qStep],sel=qAns[q.id]||[];
  const tot=QUIZ.length+(buildSwipe().length>=4?1:0);box.innerHTML=`<div class="qcard"><p class="small">${t('q_step',qStep+1,tot)}</p><h2>${esc(LANG==='en'?q.en:q.es)}</h2><div class="qopts">${q.o.map(o=>`<button type="button" data-qo="${o[0]}" aria-pressed="${sel.includes(o[0])}">${esc(LANG==='en'?o[2]:o[1])}</button>`).join('')}</div><div class="qnav"><button type="button" class="ol sm" data-qskip="1">${t('q_skip')}</button><button type="button" class="sm" data-qnext="1" ${sel.length?'':'disabled'}>${qStep===tot-1?t('q_end'):t('q_next')}</button></div></div>`;box.hidden=false}
function finishQuiz(){gusto.s={};gusto.c={};
  (qAns.pz||[]).forEach(id=>gusto.s[id]=(gusto.s[id]||0)+3);
  (qAns.col||[]).forEach(f=>{gusto.c[f]=(gusto.c[f]||0)+2;(COLSTY[f]||[]).forEach(id=>gusto.s[id]=(gusto.s[id]||0)+1)});
  (qAns.vibe||[]).forEach(v=>v.split(',').forEach(id=>gusto.s[id]=(gusto.s[id]||0)+1.5));
  if(qAns.occ&&qAns.occ[0]){gusto.occ=qAns.occ[0];occ=gusto.occ}
  Object.entries(qAns.sw||{}).forEach(([id,v])=>{const p=all.find(x=>x.id===id);if(!p)return;matchStyles(p).forEach(sid=>gusto.s[sid]=(gusto.s[sid]||0)+(v>0?2:-1.5));if(v<0){nogusta.add(id)}});ls.set('espejo_nogusta',[...nogusta]);
  gusto.q=true;saveG();$('#quiz').hidden=true;seed=1;render();renderTaste()}
function matchStyles(p){const txt=(p.nombre||'')+' '+(p.nombreEn||'')+' '+(p.q||'');return STYLES.filter(s=>s.kw.test(txt)||s.br.test(p.marca||'')).map(s=>s.id)}
function dislikeItem(p,sign){matchStyles(p).forEach(id=>gusto.s[id]=(gusto.s[id]||0)-1.5*sign);famOf((p.color||'')+' '+p.nombre).forEach(f=>gusto.c[f]=(gusto.c[f]||0)-.4*sign);saveG()}
function likeItem(p,sign){if(sign>0)gusto.last=p.id;else if(gusto.last===p.id)delete gusto.last;matchStyles(p).forEach(id=>gusto.s[id]=(gusto.s[id]||0)+2*sign);famOf((p.color||'')+' '+p.nombre).forEach(f=>gusto.c[f]=(gusto.c[f]||0)+.5*sign);saveG()}
/* armario: el nombre de cada prenda y su color también cuentan */
const CFAM=[['dark'],['light'],['neutral','light'],['neutral'],['neutral','earth'],['earth'],['neutral'],['blue'],['blue'],['jewel'],['red','warm'],['pastel'],['jewel','dark'],['bright']];
function taste(){const s={...gusto.s},c={...gusto.c};
  closet.forEach(i=>{STYLES.forEach(st=>{if(st.kw.test(i.nombre))s[st.id]=(s[st.id]||0)+.5});(CFAM[i.color]||[]).forEach(f=>c[f]=(c[f]||0)+.3)});
  if(pal.length){styleRank().slice(0,3).forEach((x,k)=>s[x.s.id]=(s[x.s.id]||0)+(3-k)*.6);const fw=famWeights();Object.keys(fw).forEach(f=>c[f]=(c[f]||0)+fw[f]*2)}
  return{s,c}}
function personal(p){const{s,c}=taste(),ms=Math.max(1,...Object.values(s)),mc=Math.max(1,...Object.values(c));let v=0;
  matchStyles(p).forEach(id=>v+=(s[id]||0)/ms*2);famOf((p.color||'')+' '+p.nombre).forEach(f=>v+=(c[f]||0)/mc);return v}

/* parecido entre prendas: misma marca, mismos estilos, mismo color, mismo tipo */
function simil(p,q){if(p.id===q.id)return 0;let v=0;if(p.marca===q.marca)v+=1.5;const a=matchStyles(p),b=matchStyles(q);v+=a.filter(x=>b.includes(x)).length;
  const fa=famOf((p.color||'')+' '+p.nombre),fb=famOf((q.color||'')+' '+q.nombre);if(fa.some(x=>fb.includes(x)))v+=.7;if(p.categoria===q.categoria)v+=.5;return v}
function likeBoost(p){let m=0,n=0;all.forEach(q=>{if(favs.has(q.id))m=Math.max(m,simil(p,q));if(nogusta.has(q.id))n=Math.max(n,simil(p,q))});return m-n*.8}
function topTaste(n){const{s}=taste();return Object.entries(s).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>STYLES.find(y=>y.id===x[0])).filter(Boolean)}
function renderTaste(){const el=$('#tasteBox');if(!el)return;const tt=topTaste(3);
  el.innerHTML=`<h3>${t('taste_h')}</h3><p class="small">${tt.length?t('taste_is',tt.map(sName).join(' · ')):t('taste_none')}</p><p class="small">${t('taste_how')}</p><button type="button" class="ol sm" data-qopen="1">${gusto.q?t('q_redo'):t('q_start')}</button>`}

/* ---------- looks por reglas ---------- */
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let x=Math.imul(s^s>>>15,1|s);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
const KW={cena:/terciopelo|velvet|sat[eé]n|satin|seda|silk|lentejuelas|sequin|tafet|taffeta/i,evento:/lentejuelas|sequin|gown|largo|maxi|sat[eé]n|satin|terciopelo|velvet/i,finde:/vaquero|jeans|ganchillo|crochet|lino|linen|punto|knit/i,oficina:/midi|crep[eé]|crepe|lana|wool|cachemir|cashmere|pantal/i};

/* consejo de estilismo personalizado según las prendas de cada outfit */
function lookTip(pz){const nn=x=>x?nm(x):'',lw=x=>{const v=nn(x);return v?v[0].toLowerCase()+v.slice(1):''};const en=LANG==='en',T2=(a,b)=>en?b:a,txt=p=>((p.nombre||'')+' '+(p.nombreEn||'')+' '+(p.q||'')).toLowerCase(),has=(re,cats)=>pz.find(p=>(!cats||cats.includes(p.categoria))&&re.test(txt(p))),cat=c=>pz.find(p=>p.categoria===c);
  const fams=pz.map(p=>famOf((p.color||'')+' '+p.nombre)),neutral=fams.every(f=>!f.length||f.every(x=>['neutral','dark','light','earth'].includes(x))),bold=pz.find((p,i)=>fams[i].some(x=>['bright','red','jewel','pastel','blue'].includes(x)));
  const R=[];const add=(c,a,b)=>{if(c)R.push(T2(a,b))};
  const shiny=has(/sat[eé]n|satin|seda|silk|lentejuela|sequin|metal|lam[eé]/),knit=has(/punto|knit|jersey|sweater|lana|wool|cachemir|cashmere/),flat=has(/zapatilla|sneaker|bailarina|ballet|plan[oa]|flat|mocas[ií]n|loafer/,['calzado']);
  add(shiny&&knit,`Mezcla texturas: el brillo de tu ${lw(shiny)} con el punto hace el outfit mucho más interesante.`,`Mix textures: the shine of the ${lw(shiny)} against knitwear makes the outfit far more interesting.`);
  add(shiny&&flat,`Baja el brillo con calzado plano: tus ${lw(flat)} con algo que brilla es el contraste más moderno.`,`Tone down the shine with flats: ${lw(flat)} with something shiny is the most modern contrast.`);
  const dr=cat('vestido'),boots=has(/bota|boot|botin/,['calzado']),coat=cat('abrigo');
  add(dr&&/largo|maxi|midi|long/.test(txt(dr))&&boots,'Con un vestido largo, unas botas que se escondan bajo el bajo estilizan muchísimo.','With a long dress, boots that disappear under the hem make you look taller.');
  add(dr&&coat,`Lleva tu ${lw(coat)} abierto, sobre los hombros si quieres, para que se vea el vestido.`,`Wear the ${lw(coat)} open, or over your shoulders, so the dress shows.`);
  const jeans=has(/vaquer|jean|denim/,['bottom']),wide=has(/ancho|wide|palazzo|campana|flare|acampanad/,['bottom']),mini=has(/mini|corta|short/,['falda','vestido','bottom']);
  add(jeans&&cat('top'),'Mete solo la parte de delante del top por dentro del vaquero: marca cintura sin que quede rígido.','French-tuck just the front of the top into the jeans: it defines your waist without looking stiff.');
  add(wide,'Con pantalón ancho o acampanado, un calzado con algo de plataforma o tacón hace que la pierna no se pierda.','With wide or flared trousers, shoes with a bit of platform or heel keep your legs from disappearing.');
  add(mini,'Equilibra el largo corto con una parte de arriba de manga larga o más amplia.','Balance the short length with a long-sleeved or roomier top.');
  const print=has(/estampad|print|flor|floral|paisley|rayas|stripe/);
  add(print,`El estampado de tu ${lw(print)} manda: saca uno de sus colores para el bolso o los zapatos y deja el resto liso.`,`The ${lw(print)} print leads: pick one of its colours for the bag or shoes and keep the rest plain.`);
  add(!print&&neutral,'Al ser todo en neutros, dale vida con un toque: joyas doradas, un labio rojo o unas gafas de sol con carácter.','Since it’s all neutrals, add one spark: gold jewellery, a red lip or statement sunglasses.');
  add(!print&&!neutral&&bold,`Deja que tu ${lw(bold)} sea el protagonista y mantén lo demás en tonos tranquilos.`,`Let the ${lw(bold)} be the star and keep everything else calm.`);
  const belt=has(/cintur[oó]n|belt/),suede=has(/ante|suede/),linen=has(/lino|linen/),sand=has(/sandal/,['calzado']),bag=cat('bolso');
  add(belt,`Usa tu ${lw(belt)} para marcar la cintura y dar forma al conjunto.`,`Use the ${lw(belt)} to cinch your waist and shape the outfit.`);
  add(suede,`Ojo con el ante de tu ${lw(suede)}: mira el tiempo antes de salir, que con lluvia sufre.`,`The ${lw(suede)} is suede: check the weather first, rain ruins it.`);
  add(linen,'El lino un poco arrugado es parte de su encanto: no lo planches de más.','Slightly creased linen is part of its charm: don’t over-iron it.');
  add(sand,'Con sandalias, una pedicura en tono nude o rojo deja el look mucho más pulido.','With sandals, a nude or red pedicure makes the look far more polished.');
  add(bag&&occ==='cena'&&/tote|shopper|grande|large/.test(txt(bag)),'Para la noche, cambia el bolso grande por uno pequeño de mano.','For the evening, swap the big bag for a small clutch.');
  if(!R.length)return '';const h=[...pz.map(p=>p.id).join('')].reduce((a,c)=>a+c.charCodeAt(0),0);return R[h%R.length]+(R.length>1?' '+R[(h+1)%R.length]:'')}
let lkKey='',lkCache=null,fOcc='todo';
/* combinaciones que no gustan: se evitan esas parejas de prendas y, un poco, esas mezclas de color. Las prendas en sí no cuentan como «no me gusta» */
const famKey=p=>{const f=famOf((p.color||'')+' '+p.nombre);return f[0]||'neutral'};
function badPair(a,b){return looksNo.some(L=>L.ids.includes(a.id)&&L.ids.includes(b.id))}
function badFamPair(a,b){const x=[famKey(a),famKey(b)].sort().join('|');return looksNo.some(L=>(L.fp||[]).includes(x))}
function comboPenalty(p,base){let v=0;base.forEach(q=>{if(badPair(p,q))v-=6;else if(badFamPair(p,q))v-=1});return v}
function makeLooks(){const off=seed-1,r=rng(seed*7919+occ.length),v=visible(),by=c=>v.filter(p=>p.categoria===c).sort(()=>r()-.5);
  const kw=KW[occ],st=STYLES.find(x=>x.id===sty),score=p=>(kw&&kw.test(p.nombre+' '+(p.nombreEn||''))?2:0)+itemScore(p,st);
  const best=arr=>arr.sort((a,b)=>score(b)-score(a)+(r()-.5)*.6),noMod=p=>p.foto!=='modelo'&&okUrl(p.img);
  const NEU=['neutral','dark','light','earth'],fams=p=>{const f=famOf((p.color||'')+' '+p.nombre);return f.length?f:['neutral']};
  const harm=(p,base)=>{const f=fams(p),bf=base.flatMap(fams),isN=f.every(x=>NEU.includes(x)),baseN=bf.every(x=>NEU.includes(x));return comboPenalty(p,base)+(isN?2:0)+(f.some(x=>!NEU.includes(x)&&bf.includes(x))?2:0)-(!isN&&!baseN&&!f.some(x=>bf.includes(x))?4:0)+(noMod(p)?3:-8)};
  const pickH=(arr,base,i)=>{if(!arr.length)return null;const c=arr.filter(x=>!usedX.has(x.id)).slice(0,16).map(x=>[x,harm(x,base)+r()*1.5]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);const x=c[(i+off)%Math.min(4,c.length)]||arr[0];usedX.add(x.id);return x};const usedX=new Set();
  const pref=a=>{const ok=a.filter(noMod);return ok.length?ok:a};
  const dresses=pref(best(by('vestido'))),tops=pref(best(by('top'))),bottoms=pref(best(by('bottom').concat(by('falda')))),coats=best(by('abrigo').concat(by('chaqueta'))),shoes=best(by('calzado')),bags=best(by('bolso')),acc=best(by('accesorio'));
  const looks=[],used=new Set(),titles=t('lk_titles')[occ]||t('lk_titles').todo,tips=t('lk_tip');
  const pick=(arr,i)=>arr.length?arr[(i+off*3)%arr.length]:null;
  for(let i=0;i<3;i++){let base=[];const sep=(occ==='oficina'||occ==='finde')&&tops.length&&bottoms.length;
    if(sep||!dresses.length){const tp=pick(tops,i),bt=pick(bottoms,i);if(tp&&bt&&harm(bt,[tp])>-2&&!badPair(tp,bt))base=[tp,bt]}
    if(!base.length){const d=dresses.slice(off*3%Math.max(1,dresses.length)).concat(dresses).find(x=>!used.has(x.id))||pick(dresses,i);if(d)base=[d]}
    if(!base.length)break;base.forEach(x=>used.add(x.id));
    const extra=[(occ!=='playa'&&(occ==='cena'||i!==1))?pickH(coats,base,i):null,pickH(shoes,base,i),pickH(bags,base,i),i%2===0?pickH(acc,base,i):null].filter(Boolean);
    const pz=[...base,...extra];if(pz.length<2)continue;
    const exp=base.length===1?t('lk_dress',nm(base[0]).toLowerCase(),base[0].marca):t('lk_set',nm(base[0]).toLowerCase(),nm(base[1]).toLowerCase());
    const add=extra.length?' '+t('lk_add',extra.map(x=>nm(x).toLowerCase()).join(', ')):'';
    if(looksNo.some(L=>L.k===pz.map(p=>p.id).sort().join('+')))continue;
    looks.push({titulo:titles[i%titles.length],pz,texto:exp+add,tip:lookTip(pz)||tips[occ]||tips.todo})}
  return looks}
/* prendas del armario como piezas de look (foto propia o de tienda) */
const cUrl={};async function warmClosetUrls(){for(const i of closet){if(cUrl[i.id])continue;if(i.foto){const u=await photoUrl('p_'+i.id);if(u)cUrl[i.id]=u}else if(i.imgUrl)cUrl[i.id]=i.imgUrl}}
const ownItem=i=>({id:'w:'+i.id,own:true,marca:i.marca||'',nombre:i.nombre,categoria:i.categoria,color:t('col_list')[i.color]||'',img:cUrl[i.id]||'',_c:i.color});
const slim=p=>{const o={};['id','marca','nombre','nombreEn','categoria','color','img','foto'].forEach(k=>{if(p[k]!=null)o[k]=p[k]});return o};
const lookCatIds=L=>L.items?L.items.filter(x=>x.src!=='w').map(x=>x.id):(L.ids||[]);
const gonePz=(L,id)=>{const sp=L.snap&&L.snap[id];return sp?Object.assign({},sp,{gone:true}):null};
const findCat=(L,id)=>all.find(p=>p.id===id)||gonePz(L,id);
function snapLook(L){L.snap=L.snap||{};lookCatIds(L).forEach(id=>{const p=all.find(x=>x.id===id);if(p)L.snap[id]=slim(p)});return L}
function resolveLook(L){if(L.items)return L.items.map(x=>x.src==='w'?(()=>{const i=closet.find(c=>c.id===x.id);return i?ownItem(i):null})():findCat(L,x.id)).filter(Boolean);return (L.ids||[]).map(id=>findCat(L,id)).filter(Boolean)}
/* las prendas que salen del catálogo se quedan en tus outfits guardados (solo la foto, sin enlace de compra) */
async function keepLookPieces(){if(!all.length||!looksFav.length)return;looksFav.forEach(snapLook);let miss=looksFav.some(L=>lookCatIds(L).some(id=>!all.find(p=>p.id===id)&&!(L.snap&&L.snap[id])));
  if(miss){try{const d=await (await fetch('data/archivo.json',{cache:'no-cache'})).json(),A={};(d.prendas||[]).forEach(p=>A[p.id]=p);looksFav.forEach(L=>lookCatIds(L).forEach(id=>{if(!L.snap[id]&&A[id])L.snap[id]=slim(fixCat(Object.assign({},A[id])))}))}catch(e){}}
  ls.set('espejo_looksfav',looksFav)}
window.espejoFavLooks=()=>looksFav.map(L=>({t:L.t||'',items:resolveLook(L).map(p=>({img:/^https:/.test(p.img||'')?p.img:'',marca:p.marca||'',nombre:nm(p),cat:p.categoria,color:p.own?(COLHEX[p._c]||'#a39181'):colorOf(p.color)}))})).filter(L=>L.items.length);
const lookKey=l=>l.pz.map(p=>p.id).sort().join('+');
function lookBlock(l){const k=lookKey(l),on=looksFav.some(x=>x.k===k);return `<article class="stl"><div class="lookwrap">${collage(l.pz)}<button type="button" class="fav lookfav" data-lookfav="${esc(k)}" data-lt="${esc(l.titulo)}" aria-pressed="${on}" aria-label="${esc(t('look_save'))}">${heart}</button><button type="button" class="nofav looknofav" data-lookno="${esc(k)}" aria-label="${esc(t('look_no'))}">${broken}</button></div><div class="info"><span class="kick">${esc(t('occ_'+occ))}${sty!=='todo'?' · '+esc(sName(STYLES.find(x=>x.id===sty))):''} · ${t('n_items',l.pz.length)}</span><h3>${esc(l.titulo)}</h3><p>${esc(l.texto)}</p><p style="color:var(--mut)">${esc(l.tip)}</p>
  <div class="plist">${l.pz.map(p=>`<a class="prow" href="${esc(buyUrl(p))}" target="_blank" rel="noopener sponsored"><div class="th">${pic(p)}</div><div><b>${esc(nm(p))}</b><span>${esc(p.marca)} · ${esc(p.tienda)}</span></div><div style="text-align:right">${priceHtml(p)}<div class="buy">${t('buy')}</div></div></a>`).join('')}</div></div></article>`}

/* ---------- pintar ---------- */
function chips(el,list,cur,attr){el.innerHTML=list.map(([k,n])=>`<button type="button" ${attr}="${k}" aria-pressed="${k===cur}">${esc(n)}</button>`).join('')}
function render(){
  renderStyleUI();
  chips($('#occChips'),['todo','cena','oficina','finde','evento'].map(k=>[k,t('occ_'+k)]),occ,'data-occ');
  /* los looks solo cambian al pulsar «Otras combinaciones», la ocasión, el estilo o el país: así no desaparecen al darles al corazón */
  const lk=[seed,occ,sty,CC,all.length,JSON.stringify(perf)].join('|');if(lk!==lkKey||!lkCache){lkCache=makeLooks();lkKey=lk}const looks=lkCache;renderHomeLook(looks);
  $('#lookList').innerHTML=looks.length?looks.map(lookBlock).join(''):`<p class="empty">${t('few')}</p>`;
  $('#heroBoard').innerHTML=looks[0]?collage(looks[0].pz):'';
  let v0=visible();const hid=all.length-v0.length;
  /* «Para ti»: solo lo que encaja con el gusto de cada persona; «Todas»: todo el catálogo */
  const hasT=topTaste(1).length>0;let v=v0;
  if(sMode==='ti'&&hasT){const{s:sw}=taste(),top=Object.entries(sw).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]);
    const LB={};v0.forEach(p=>LB[p.id]=likeBoost(p));v0=v0.filter(p=>!nogusta.has(p.id));const mine=v0.filter(p=>matchStyles(p).some(id=>top.includes(id))||LB[p.id]>=2);v=mine.length>=12?mine:mine.concat(v0.filter(p=>!mine.includes(p)).slice(0,12-mine.length));
    const K=p=>(favs.has(p.id)?-99:0)+LB[p.id]*1.5+personal(p);v=[...v].sort((a,b)=>K(b)-K(a))}
  chips($('#modeChips'),[['ti',t('for_you')],['todas',t('all_sale')]],sMode,'data-smode');
  $('#modeNote').textContent=sMode==='ti'?(hasT?t('for_you_n',v.length,topTaste(3).map(sName).join(', ')):t('for_you_none')):'';
  let base=oAll?sorted():v;
  chips($('#ordChips'),[['ti',t('ord_ti')],['desc',t('ord_desc')],['bajo',t('ord_low')],['nuevo',t('ord_new')]],sOrd,'data-ord');
  {const sym=(()=>{try{return new Intl.NumberFormat(LANG==='en'?'en-GB':'es-ES',{style:'currency',currency:curOf()}).formatToParts(0).find(x=>x.type==='currency').value}catch(e){return '€'}})();
   $('#pMinL').textContent=t('p_min')+' ('+sym+')';$('#pMaxL').textContent=t('p_max')+' ('+sym+')';
   const r=RATE[curOf()]||1;sMinE=pMin>0?pMin/r:0;sMax=pMax>0?pMax/r:0}
  {const n=(sOrd!=='ti'?1:0)+((sMinE||sMax)?1:0)+(mySizes('ropa').length||mySizes('vaquero').length||mySizes('calzado').length?1:0);$('#fCount').textContent=n?n:''}
  if(sMinE||sMax)base=base.filter(p=>{const e=Number(p.precioEUR);return e>0&&(!sMinE||e>=sMinE)&&(!sMax||e<=sMax)});
  if(sOrd==='desc')base=[...base].sort((a,b)=>disc(b)-disc(a));else if(sOrd==='bajo')base=[...base].sort((a,b)=>(Number(a.precioEUR)||1e9)-(Number(b.precioEUR)||1e9));else if(sOrd==='nuevo')base=[...base].sort((a,b)=>isNew(b)-isNew(a));
  const nv=v0.filter(isNew);$('#newBox').innerHTML=nv.length?`<h3 class="because">${t('new_h',nv.length)}</h3><div class="hscroll">${nv.slice(0,12).map(card).join('')}</div>`:'';
  $('#oCount').textContent=(all.length?t('n_products',all.length):'')+(updated?' · '+t('updated',updated):'');
  $('#oHidden').textContent=hid?t('n_hidden',hid):'';
  const used=CATK.filter(k=>base.some(p=>p.categoria===k));
  chips($('#catChips'),[['todo',t('all')],...used.map(k=>[k,t('cat_'+k)])],fCat,'data-cat');
  const vo=fCat==='todo'?base:base.filter(p=>p.categoria===fCat);
  const lp=sMode==='ti'&&gusto.last&&all.find(x=>x.id===gusto.last&&favs.has(x.id));
  $('#becauseBox').innerHTML=lp?(()=>{const sm=v0.filter(p=>!favs.has(p.id)).map(p=>[p,simil(p,lp)]).filter(x=>x[1]>=1.5).sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x[0]);return sm.length?`<h3 class="because">${esc(t('because',nm(lp)))}</h3><div class="grid">${sm.map(card).join('')}</div><h3 class="because">${t('more_you')}</h3>`:''})():'';
  /* escaparate de rebajas en la portada y contador en el menú */
  {const pick=(sMode==='ti'?v:v0).filter(p=>!nogusta.has(p.id)&&okUrl(p.img)).slice(0,12),mx=Math.max(0,...v0.map(disc));
   $('#stripList').innerHTML=pick.map(card).join('');$('#stripUpto').textContent=mx?t('strip_upto',mx):'';$('#saleBadge').textContent=v0.length||'';$('#favBadge').textContent=(favs.size+looksFav.length)||''}
  $('#oList').innerHTML=vo.length?`<div class="grid">${vo.map(card).join('')}</div>`:`<p class="empty">${(sMax||sMinE)?t('empty_range'):t('empty_sale')}</p>`;
  {const fp=$('#favPrev');if(fp){const fv0=sorted().filter(p=>favs.has(p.id)).slice(0,4),lk0=looksFav.slice(0,2).map(resolveLook).filter(x=>x.length);
    fp.innerHTML=(fv0.length||lk0.length)?`<p class="small">${t('fp_n',looksFav.length,favs.size)}</p><div class="fpgrid">${lk0.map(pz=>`<a href="#favoritos" class="fplook">${collage(pz)}</a>`).join('')}${fv0.map(p=>`<a href="#favoritos" class="fpitem">${pic(p)}</a>`).join('')}</div><a class="btn ol" href="#favoritos" style="margin-top:14px;display:inline-flex">${t('fp_all')}</a>`:`<p class="small" style="margin:0">${t('fp_empty')}</p>`}}
  const LF=fOcc==='todo'?looksFav:looksFav.filter(L=>L.occ===fOcc);
  $('#lookFavs').innerHTML=looksFav.length?`<h3 class="because">${t('looks_saved_h',looksFav.length)}</h3><div class="chips" id="favOcc">${['todo','cena','oficina','finde','evento'].map(k=>`<button type="button" data-focc="${k}" aria-pressed="${fOcc===k}">${esc(t('occ_'+k))}</button>`).join('')}</div>${LF.length?'':`<p class="small">${t('focc_none')}</p>`}<div class="lgrid">${LF.map(L=>{const pz=resolveLook(L);return pz.length?`<div><div class="lookwrap">${collage(pz)}<button type="button" class="fav lookfav" data-lookfav="${esc(L.k)}" aria-pressed="true" aria-label="${esc(t('look_save'))}">${heart}</button></div><p class="small" style="margin:6px 0 0">${esc(L.t||'')}${L.occ&&L.occ!=='todo'?' · '+esc(t('occ_'+L.occ)):''}${L.custom?' · '+t('by_you'):''}</p></div>`:''}).join('')}</div><h3 class="because">${t('pieces_saved_h')}</h3>`:'';
  const fv=sorted().filter(p=>favs.has(p.id)),dr=fv.filter(drop);
  $('#dropBox').innerHTML=dr.length?`<div class="simmsg ok">${esc(t('drop_msg',dr.length))}</div>`:'';
  $('#favList').innerHTML=fv.length?`<div class="grid">${fv.map(card).join('')}</div>`:`<p class="empty">${t('empty_favs')}</p>`}
const opt=(list,v)=>`<option value="">${esc(t('not_set'))}</option>`+list.map(x=>`<option${x===v?' selected':''}>${x}</option>`).join('');
function applyLang(){document.documentElement.lang=LANG;
  document.querySelectorAll('[data-t]').forEach(n=>{n.textContent=t(n.dataset.t)});
  document.querySelectorAll('[data-tp]').forEach(n=>{n.placeholder=t(n.dataset.tp)});
  document.querySelectorAll('[data-ta]').forEach(n=>n.setAttribute('aria-label',t(n.dataset.ta)));
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===LANG)));
  $('#pais').innerHTML=COUNTRIES.map(c=>`<option value="${c[0]}"${c[0]===CC?' selected':''}>${LANG==='en'?c[2]:c[1]}</option>`).join('');
  const s=perf.tallas||{},m=perf.max||{};
  fillSizes();
  $('#maxRow').innerHTML=CATK.map(k=>`<div><label for="m_${k}">${k==='top'?t('max_top'):t('cat_'+k)}</label><input id="m_${k}" type="number" inputmode="numeric" min="0" step="10" placeholder="${esc(t('no_limit'))}" value="${m[k]>0?m[k]:''}"></div>`).join('');
  render();fillSelects();renderMirror();renderCloset();renderInsp();renderSim();renderTaste();if(!$('#quiz').hidden)renderQuiz()}


/* ---------- mi espejo: foto diaria, armario y diario (todo en este dispositivo) ---------- */
const COLHEX=['#1e1e1e','#f4f2ec','#e9dfcc','#d8c3a5','#a87444','#5c3d2e','#8c8c8c','#35507a','#4a6a96','#3e5a3f','#b3261e','#e3a5b4','#5f1f2b','#b8a07a'];
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const daysBetween=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
let closet=ls.get('espejo_armario',[]),diary=ls.get('espejo_diario',{}),todayPick=new Set((diary[today()]||{}).items||[]),calM=new Date(),cCat='todo';
const saveCloset=()=>ls.set('espejo_armario',closet),saveDiary=()=>ls.set('espejo_diario',diary);
let dbp=null;function idb(){if(!dbp)dbp=new Promise((res,rej)=>{try{const r=indexedDB.open('espejo',1);r.onupgradeneeded=()=>r.result.createObjectStore('fotos');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}});return dbp}
/* Safari a veces no deja guardar Blobs en IndexedDB: se guardan como bytes */
async function putPhoto(k,b){const buf=await b.arrayBuffer(),db=await idb();return new Promise((res,rej)=>{const tx=db.transaction('fotos','readwrite');tx.objectStore('fotos').put({buf,type:b.type||'image/jpeg'},k);tx.oncomplete=res;tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)})}
const toBlob=v=>!v?null:v instanceof Blob?v:v.buf?new Blob([v.buf],{type:v.type||'image/jpeg'}):null;
async function delPhoto(k){try{const db=await idb();await new Promise(res=>{const tx=db.transaction('fotos','readwrite');tx.objectStore('fotos').delete(k);tx.oncomplete=res;tx.onerror=res})}catch(e){}delete urls[k];const b=ls.get('espejo_borradas',[]);if(!b.includes(k)){b.push(k);ls.set('espejo_borradas',b)}}
async function getPhoto(k){try{const db=await idb();return await new Promise(res=>{const r=db.transaction('fotos').objectStore('fotos').get(k);r.onsuccess=()=>res(toBlob(r.result));r.onerror=()=>res(null)})}catch(e){return null}}
const urls={};async function photoUrl(k){if(urls[k])return urls[k];const b=await getPhoto(k);if(!b)return'';urls[k]=URL.createObjectURL(b);return urls[k]}
async function decodeImg(file){try{return await createImageBitmap(file)}catch(e){}
  return await new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>res(im);im.onerror=()=>rej(new Error('img'));im.src=u})}
async function shrink(file,max=1000){let bm;try{bm=await decodeImg(file)}catch(e){return file}
  const W=bm.width||bm.naturalWidth,H=bm.height||bm.naturalHeight,k=Math.min(1,max/Math.max(W,H));const c=document.createElement('canvas');c.width=Math.round(W*k);c.height=Math.round(H*k);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);
  return new Promise(r=>c.toBlob(b=>r(b||file),'image/jpeg',.85))}
function wornStats(id){const ds=Object.keys(diary).filter(d=>(diary[d].items||[]).includes(id)).sort();return{n:ds.length,last:ds[ds.length-1]||null}}
const ctile=it=>{const h=COLHEX[it.color]||'#a39181';return `<div class="tile" style="background:${h};color:${light(h)?'#111':'#fff'}">${esc(t('cat_'+it.categoria))}<small>${esc(it.nombre)}</small></div>`};
const mySizes=k=>{const v=(perf.tallas||{})[k];return Array.isArray(v)?v:v?[String(v)]:[]};
function sizeOpts(k){const cur=mySizes(k);return SIZES[k].map(v=>`<button type="button" data-sz="${k}|${v}" aria-pressed="${cur.includes(v)}">${esc(sizeLabel(k,v))}</button>`).join('')}
function fillSizes(){[['tRopa','ropa'],['tVaq','vaquero'],['tCal','calzado'],['fRopa','ropa'],['fVaq','vaquero'],['fCal','calzado']].forEach(([id,k])=>{const el=$('#'+id);if(el)el.innerHTML=sizeOpts(k)})}
function fillSelects(){const cat=CATK.map(k=>`<option value="${k}">${esc(t('cat_'+k))}</option>`).join(''),col=t('col_list').map((n,i)=>`<option value="${i}">${esc(n)}</option>`).join('');
  ['#aCat','#cCat'].forEach(q=>{$(q).innerHTML=cat});['#aCol','#cCol'].forEach(q=>{$(q).innerHTML=col})}
function addItem(nombre,cat,col){nombre=nombre.trim();if(!nombre)return null;const it={id:'c'+Date.now().toString(36),nombre,categoria:cat,color:+col,creado:today()};closet.push(it);saveCloset();return it}
function streak(){let n=0,d=new Date();if(!diary[today()])d.setDate(d.getDate()-1);for(;;){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(diary[k]&&diary[k].foto){n++;d.setDate(d.getDate()-1)}else break}return n}
function idea(){const td=today(),age=it=>{const w=wornStats(it.id);return w.last?daysBetween(w.last,td):9999},by=c=>closet.filter(i=>i.categoria===c&&!todayPick.has(i.id)).sort((a,b)=>age(b)-age(a));
  const dr=by('vestido'),tp=by('top'),bt=by('bottom').concat(by('falda')),co=by('abrigo'),sh=by('calzado'),bg=by('bolso');let base=[];
  if(tp.length&&bt.length&&(!dr.length||age(tp[0])>=age(dr[0])))base=[tp[0],bt[0]];else if(dr.length)base=[dr[0]];
  if(!base.length)return `<h3>${t('idea_h')}</h3><p class="small">${t('idea_need')}</p>`;
  const pz=[...base,co[0],sh[0],bg[0]].filter(Boolean),star=base[0],a=age(star);
  const why=toneP(0)+(a>=9999?t('idea_new',star.nombre.toLowerCase()):t('idea_old',star.nombre.toLowerCase(),a));
  return `<h3>${t('idea_h')}</h3><p>${esc(why)}</p><div class="pick" style="margin-top:10px">${pz.map(i=>`<span class="pick-i" style="display:inline-flex;gap:6px;align-items:center;border:1px solid var(--line);background:#fff;padding:6px 10px;font-size:13px"><span class="dot" style="background:${COLHEX[i.color]||'#a39181'}"></span>${esc(i.nombre)}</span>`).join('')}</div>`}
function alerts(){const td=today(),out=[];const old=closet.filter(i=>{const w=wornStats(i.id);return w.last&&daysBetween(w.last,td)>30}).map(i=>i.nombre);
  const week=Object.keys(diary).filter(d=>daysBetween(d,td)<7),cnt={};week.forEach(d=>(diary[d].items||[]).forEach(id=>{cnt[id]=(cnt[id]||0)+1}));
  const rep=closet.filter(i=>(cnt[i.id]||0)>=3).map(i=>i.nombre);
  if(old.length)out.push(t('forgotten',old.slice(0,4).join(', ')));if(rep.length)out.push(t('repeated',rep.slice(0,3).join(', ')));
  return out.map(x=>`<p class="alert">${esc(x)}</p>`).join('')}
async function renderShot(){const u=await photoUrl('d_'+today());$('#shot').innerHTML=(u?`<img src="${u}" alt="">`:'')+`<label class="btn" for="selfie">${t(u?'retake':'take')}</label>`+(u?`<button type="button" class="ol sm delshot" data-delshot="1">${t('del_photo')}</button>`:'');}
async function renderCal(){const y=calM.getFullYear(),m=calM.getMonth(),first=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate(),td=today();
  $('#calTitle').textContent=t('months')[m]+' '+y;
  let h=t('days').map(d=>`<div class="dw">${d}</div>`).join('')+'<div></div>'.repeat(first);
  for(let d=1;d<=n;d++){const k=y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');h+=`<div class="d${diary[k]&&diary[k].foto?' has':''}${k===td?' today':''}" data-day="${k}"><span>${d}</span></div>`}
  $('#cal').innerHTML=h;for(const k of Object.keys(diary)){if(!diary[k].foto)continue;const cell=document.querySelector(`[data-day="${k}"]`);if(cell){const u=await photoUrl('d_'+k);if(u&&cell.isConnected)cell.insertAdjacentHTML('beforeend',`<img src="${u}" alt="">`)}}}
function renderMirror(){const s=streak();$('#streak').textContent=s===1?t('streak1'):s?t('streak',s):'';
  $('#pick').innerHTML=closet.map(i=>`<button type="button" data-pick="${esc(i.id)}" aria-pressed="${todayPick.has(i.id)}"><span class="dot" style="background:${COLHEX[i.color]||'#a39181'}"></span>${esc(i.nombre)}</button>`).join('');
  $('#alerts').innerHTML=alerts();renderHoy();renderDiario();renderShot();renderCal();renderExtras()}
function renderCloset(){$('#closetCount').textContent=closet.length?t('n_items',closet.length):'';
  const used=CATK.filter(k=>closet.some(i=>i.categoria===k));chips($('#closetChips'),closet.length?[['todo',t('all')],...used.map(k=>[k,t('cat_'+k)])]:[],cCat,'data-ccat');
  const v=cCat==='todo'?closet:closet.filter(i=>i.categoria===cCat),td=today();
  $('#closetList').innerHTML=v.length?`<div class="grid">${v.map(i=>{const w=wornStats(i.id);return `<div class="ccard"><div class="ph${i.cut||i.imgUrl?' cut':''}" data-cph="${esc(i.id)}">${i.imgUrl&&!i.foto?`<img src="${esc(i.imgUrl)}" alt="" referrerpolicy="no-referrer">`:ctile(i)}</div>${i.marca?`<span class="brand">${esc(i.marca)}</span>`:''}<b style="font-weight:500">${esc(i.nombre)}</b> <button type="button" class="lnkbtn small" data-ren="${esc(i.id)}">${t('rename')}</button><span class="brand">${w.n===1?t('worn1'):w.n?t('worn',w.n):t('never')}${w.last?' · '+(w.last===td?t('today_w'):t('last',daysBetween(w.last,td))):''}</span>${i.foto?`<button type="button" class="del" data-lens="${esc(i.id)}">${t('lens_btn')}</button>`:''}<button type="button" class="del" data-cfoto="${esc(i.id)}">${i.foto||i.imgUrl?t('c_chphoto'):t('c_addphoto')}</button>${i.foto||i.imgUrl?`<button type="button" class="del" data-cdelfoto="${esc(i.id)}">${t('del_photo')}</button>`:''}<button type="button" class="del" data-del="${esc(i.id)}">${t('remove')}</button></div>`}).join('')}</div>`:`<p class="empty">${t('closet_empty')}</p>`;
  v.filter(i=>i.foto).forEach(async i=>{const u=await photoUrl('p_'+i.id);const el=document.querySelector(`[data-cph="${i.id}"]`);if(u&&el)el.innerHTML=`<img src="${u}" alt="" style="width:100%;height:100%;object-fit:cover">`})}
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.pick){const id=b.dataset.pick;todayPick.has(id)?todayPick.delete(id):todayPick.add(id);b.setAttribute('aria-pressed',String(todayPick.has(id)));return}
  if(b.dataset.ccat){cCat=b.dataset.ccat;renderCloset();return}
  if(b.dataset.delshot){if(!b.dataset.armed){b.dataset.armed='1';b.textContent=t('sure');return}const k=today();await delPhoto('d_'+k);await delPhoto('do_'+k);if(diary[k]){delete diary[k].foto;saveDiary()}renderMirror();return}
  if(b.dataset.cdelfoto){if(!b.dataset.armed){b.dataset.armed='1';b.textContent=t('sure');return}const it=closet.find(i=>i.id===b.dataset.cdelfoto);if(it){await delPhoto('p_'+it.id);if(it.orig)await delPhoto('o_'+it.id);it.foto=false;delete it.cut;delete it.imgUrl;delete it.orig;delete it.src;saveCloset()}renderCloset();return}
  if(b.dataset.lens){lensShare(b.dataset.lens);return}
  if(b.dataset.cfoto){cEditId=b.dataset.cfoto;$('#cFotoEdit').click();return}
  if(b.dataset.del){if(!b.dataset.armed){b.dataset.armed='1';b.textContent=t('sure');return}closet=closet.filter(i=>i.id!==b.dataset.del);saveCloset();renderCloset();renderMirror();return}
  if(b.id==='calPrev'||b.id==='calNext'){calM=new Date(calM.getFullYear(),calM.getMonth()+(b.id==='calNext'?1:-1),1);renderCal();return}
  if(b.id==='saveDay'){const k=today();if(!(diary[k]&&diary[k].foto)){$('#daySt').textContent=t('need_photo');return}diary[k].items=[...todayPick];saveDiary();$('#daySt').textContent=t('saved_day');renderMirror();renderCloset()}});
$('#selfie').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;const k=today();try{const b=await shrink(f);await putPhoto('d_'+k,b);await putPhoto('do_'+k,b);delete urls['d_'+k];diary[k]={...(diary[k]||{}),foto:true,items:[...todayPick]};saveDiary();renderMirror();detect(b);magazine(b)}catch(err){$('#daySt').textContent=String(err&&err.message||err)}e.target.value=''});
let aFile=null,aCut=false,aOrig=null;$('#aFoto').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;$('#aFotoL').textContent=t('c_cutting');const r=await garmentPhoto(f);aFile=r.blob;aCut=r.cut;aOrig=r.orig;$('#aFotoL').textContent=t('c_photo_ok');try{const c=await photoColors(aFile);if(c[0])$('#aCol').value=c[0].i}catch(er){}e.target.value=''});
$('#addToday').addEventListener('submit',async e=>{e.preventDefault();const it=addItem($('#aNombre').value,$('#aCat').value,$('#aCol').value);if(!it)return;if($('#aMarca').value.trim()){it.marca=$('#aMarca').value.trim();saveCloset();$('#aMarca').value=''}if(aFile){await putPhoto('p_'+it.id,aFile);if(aCut&&aOrig){await putPhoto('o_'+it.id,aOrig);it.orig=true}it.foto=true;it.cut=aCut;saveCloset();aFile=null;$('#aFotoL').textContent=t('c_photo')}todayPick.add(it.id);$('#aNombre').value='';renderMirror();renderCloset()});
let cFile=null,cEditId=null;
async function guessCol(b){try{const c=await photoColors(b);if(c[0])$('#cCol').value=c[0].i}catch(e){}}
let cCut=false,cOrig=null;
const NOUN={top:['Prenda de arriba','Top',1],bottom:['Pantalón','Trousers',0],falda:['Falda','Skirt',1],vestido:['Vestido','Dress',0],chaqueta:['Chaqueta','Jacket',1],abrigo:['Abrigo','Coat',0],calzado:['Zapatos','Shoes',0],bolso:['Bolso','Bag',0],accesorio:['Accesorio','Accessory',0]};
/* varias fotos a la vez: cada foto es una prenda del tipo elegido, con su color detectado y el fondo recortado */
async function batchAdd(files){const cat=$('#cCat').value,n=NOUN[cat]||NOUN.top;let k=0;$('#cFotoL').textContent=t('c_batch',0,files.length);
  for(const f of files){try{const r=await garmentPhoto(f);let ci=0;try{const c=await photoColors(r.blob);if(c[0])ci=c[0].i}catch(er){}
    const it=addItem(dName({es:n[0],en:n[1],fem:n[2],color:ci}),cat,ci);if(!it)continue;await putPhoto('p_'+it.id,r.blob);if(r.cut){await putPhoto('o_'+it.id,r.orig);it.orig=true}it.foto=true;it.cut=r.cut;saveCloset();k++;$('#cFotoL').textContent=t('c_batch',k,files.length)}catch(er){}}
  $('#cFotoL').textContent=t('c_photo');toast(t('c_batch_ok',k));renderCloset();renderMirror()}
$('#cFoto').addEventListener('change',async e=>{if(e.target.files.length>1){const fs=[...e.target.files];e.target.value='';batchAdd(fs);return}const f=e.target.files[0];if(!f)return;$('#cFotoL').textContent=t('c_cutting');const r=await garmentPhoto(f);cFile=r.blob;cCut=r.cut;cOrig=r.orig;$('#cFotoL').textContent=t('c_photo_ok');guessCol(cFile);e.target.value=''});
$('#addCloset').addEventListener('submit',async e=>{e.preventDefault();const it=addItem($('#cNombre').value,$('#cCat').value,$('#cCol').value);if(!it)return;if($('#cMarca').value.trim()){it.marca=$('#cMarca').value.trim();saveCloset();$('#cMarca').value=''}
  if(cFile){await putPhoto('p_'+it.id,cFile);if(cCut&&cOrig){await putPhoto('o_'+it.id,cOrig);it.orig=true}it.foto=true;it.cut=cCut;saveCloset();cFile=null;$('#cFotoL').textContent=t('c_photo')}
  $('#cNombre').value='';renderCloset();renderMirror()});
$('#cFotoEdit').addEventListener('change',async e=>{const f=e.target.files[0];if(!f||!cEditId)return;const r=await garmentPhoto(f);await putPhoto('p_'+cEditId,r.blob);if(r.cut)await putPhoto('o_'+cEditId,r.orig);delete urls['p_'+cEditId];const it=closet.find(i=>i.id===cEditId);if(it){it.foto=true;it.cut=r.cut;it.orig=r.cut;delete it.src;saveCloset()}e.target.value='';renderCloset()});

$('#inspIn').addEventListener('change',async e=>{const fs=[...e.target.files];if(!fs.length)return;$('#inspSt').textContent=t('insp_saving');
  let ok=0,fail='';for(const f of fs){try{const b=await shrink(f,900),id='i'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);await putPhoto('i_'+id,b);insp.push(id);ok++}catch(err){fail=String(err&&err.message||err)}}
  ls.set('espejo_insp',insp);try{await rebuildDNA()}catch(e){}$('#inspSt').textContent=ok?t('insp_saved'):t('insp_fail',fail);e.target.value='';renderInsp();render()});

/* ---------- buscar parecidas a partir de una foto ---------- */
let simCat='look',simData=null;
const rgbOf=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const cdist=(a,b)=>Math.sqrt(2*(a[0]-b[0])**2+4*(a[1]-b[1])**2+3*(a[2]-b[2])**2);
async function photoColors(file){const bm=await decodeImg(file);const c=document.createElement('canvas');c.width=60;c.height=80;const g=c.getContext('2d');
  /* el centro de la foto, donde suele estar la prenda */
  const BW=bm.width||bm.naturalWidth,BH=bm.height||bm.naturalHeight;g.drawImage(bm,BW*.2,BH*.12,BW*.6,BH*.76,0,0,60,80);const d=g.getImageData(0,0,60,80).data,cnt=new Array(COLHEX.length).fill(0),ref=COLHEX.map(rgbOf);
  for(let i=0;i<d.length;i+=4){const px=[d[i],d[i+1],d[i+2]];let bi=0,bd=1e9;ref.forEach((r,j)=>{if(j===13)return;const dd=cdist(px,r);if(dd<bd){bd=dd;bi=j}});cnt[bi]++}
  const tot=cnt.reduce((a,b)=>a+b,0);return cnt.map((n,i)=>({i,w:n/tot})).filter(x=>x.w>.12).sort((a,b)=>b.w-a.w).slice(0,3)}
function topStyle(){const s=STYLES.find(x=>x.id===sty);return s||(pal.length?styleRank()[0].s:null)}
function simMatch(cols){const pool0=visible().length>=8?visible():sorted().filter(inZone);const cref=cols.map(c=>({r:rgbOf(COLHEX[c.i]),w:c.w}));
  const cscore=p=>{const r=rgbOf(colorOf((p.color||'')+' '+p.nombre));return Math.max(...cref.map(c=>c.w*Math.max(0,1-cdist(r,c.r)/420)))};
  const sc=p=>cscore(p)*4+itemScore(p,STYLES.find(x=>x.id===sty))*.4+(parseInt(String(p.descuento).replace(/\D/g,''))||0)/100;
  const sc0=simCat!=='look'?simCat:(simData&&simData.kind?simData.kind.cat:null);if(sc0)return pool0.filter(p=>p.categoria===sc0).sort((a,b)=>sc(b)-sc(a)).slice(0,5);
  const out=[];['vestido','top','bottom','falda','calzado','bolso','abrigo','accesorio'].forEach(k=>{const b=pool0.filter(p=>p.categoria===k).sort((a,b)=>sc(b)-sc(a))[0];if(b&&out.length<5)out.push(b)});
  return out.length<5?out.concat(pool0.filter(p=>!out.includes(p)).sort((a,b)=>sc(b)-sc(a)).slice(0,5-out.length)):out}
function simCloset(cols){const cat0=simData&&simData.kind?simData.kind.cat:null,cats=simCat!=='look'?[simCat]:cat0?[cat0]:CATK;const main=cols[0];const near=i=>main&&(main.i===i.color||cdist(rgbOf(COLHEX[i.color]||'#a39181'),rgbOf(COLHEX[main.i]))<60);
  return closet.filter(i=>cats.includes(i.categoria)&&near(i))}
function simRecs(){const st=topStyle(),stn=st?sName(st):t('sty_todo'),keys=st?(LANG==='en'?st.k_en:st.k_es):'';const pool=sorted().filter(inZone),n=k=>closet.filter(i=>i.categoria===k).length,out=[];
  const best=k=>pool.filter(p=>p.categoria===k&&!out.some(o=>o.p===p)).sort((a,b)=>itemScore(b,st)-itemScore(a,st))[0];
  const need=[['abrigo',1],['calzado',2],['bolso',1],['bottom',2],['top',3],['vestido',1]];
  for(const[k,min]of need){if(out.length>=3)break;const c=n(k);if(c<min){const p=best(k);const cn=t('cat_'+k).toLowerCase();out.push({txt:st?(c===0?t('sim_gap',cn,stn,keys):t('sim_few2',cn,c,stn,keys)):(c===0?t('sim_gen',cn):t('sim_gen2',cn,c)),p})}}
  if(!out.length){const p=pool.sort((a,b)=>itemScore(b,st)-itemScore(a,st))[0];out.push({txt:st?t('sim_done',stn,keys):t('sim_gen3'),p})}
  return out}
function renderSim(){chips($('#simCat'),[['look',t('sim_look')],...CATK.map(k=>[k,t('cat_'+k)])],simCat,'data-simcat');
  $('label[for="simIn"]').textContent=simData?t('sim_btn2'):t('sim_btn');
  if(!simData){$('#simRes').innerHTML='';return}
  const{url,cols}=simData,opts=simMatch(cols),has=simCloset(cols),recs=simRecs(),names=cols.map(c=>t('col_list')[c.i].toLowerCase()).join(', ');
  const msg=!closet.length?`<div class="simmsg">${esc(t('sim_noc'))}</div>`:has.length?`<div class="simmsg">${esc(t('sim_has',has.slice(0,3).map(i=>i.nombre).join(', ')))}</div>`:`<div class="simmsg ok">${esc(t('sim_hasnt'))}</div>`;
  $('#simRes').innerHTML=`<div class="simtop"><img src="${url}" alt=""><div>${simData.kind?`<p style="margin:0 0 4px"><b>${esc(t('sim_seen',(LANG==='en'?simData.kind.en:simData.kind.es).toLowerCase()))}</b></p>`:''}<p class="small" style="margin:0">${esc(t('sim_cols',names))}</p><div class="pal" style="margin-top:8px">${cols.map(c=>`<span style="background:${COLHEX[c.i]}"></span>`).join('')}</div></div></div>${msg}${(()=>{const pr=+(simData.price||0),bv=buyVerdict(simCat==='look'?'top':simCat,cols,pr);return `<div class="buybox"><h3>${t('buy_h')}</h3><label class="small">${t('buy_price')} <input id="buyPrice" type="number" inputmode="decimal" min="0" value="${pr||''}"></label><p><b>${t('buy_'+bv.v)}</b></p><p class="small">${t('buy_looks',bv.looks)}${bv.cpu?' · '+t('buy_cpu',money(bv.cpu/(RATE[curOf()]||1)*(RATE[curOf()]||1))):''}</p></div>`})()}<h3>${t('sim_opts')}</h3>${opts.length?`<div class="grid">${opts.map(card).join('')}</div>`:''}${opts.length<5?`<p class="small">${t('sim_few')}</p>`:''}<h3>${t('sim_inv')}</h3>${recs.map(r=>`<p class="rec">${esc(r.txt)}</p>${r.p?`<div class="grid" style="margin-bottom:14px">${card(r.p)}</div>`:''}`).join('')}<p class="small">${t('sim_how')}</p>`}
$('#simIn').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;$('#simRes').innerHTML=`<p class="small">${t('sim_wait')}</p>`;
  try{const b=await shrink(f,700);simData={url:URL.createObjectURL(b),cols:await photoColors(b),kind:null};try{const m=await getVis();if(m&&m.classify)simData.kind=await m.classify(b)}catch(er){}}catch(err){simData=null}e.target.value='';renderSim()});

setTimeout(()=>{if(/^#voto=/.test(location.hash))return;if(!ls.get('espejo_tuto',0)&&!localStorage.getItem('espejo_noquiz')){tutoI=0;renderTuto();return}if(!gusto.q&&!localStorage.getItem('espejo_noquiz')){qStep=0;qAns={};renderQuiz()}else if(gusto.occ&&occ==='todo'){occ=gusto.occ;render()}},600);
/* ---------- recorte del fondo (en el móvil, sin servidores) ----------
   1) toma el color del fondo en los bordes; 2) rellena desde los bordes todo lo parecido;
   3) limpia huecos y suaviza el borde; 4) recorta a la prenda. Si el fondo no es liso, deja la foto como está. */
async function cutout(blob,opt){let bm;try{bm=await decodeImg(blob)}catch(e){return null}
  const W0=bm.width||bm.naturalWidth,H0=bm.height||bm.naturalHeight,k=Math.min(1,800/Math.max(W0,H0)),W=Math.round(W0*k),H=Math.round(H0*k);
  const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(bm,0,0,W,H);
  const im=g.getImageData(0,0,W,H),d=im.data,N=W*H;
  /* suavizado ligero para que la textura del fondo no corte el relleno */
  const L=new Float32Array(N*3);for(let y=0;y<H;y++)for(let x=0;x<W;x++){let r=0,gg=0,b=0,n=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=H)continue;const i=(yy*W+xx)*4;r+=d[i];gg+=d[i+1];b+=d[i+2];n++}const j=(y*W+x)*3;L[j]=r/n;L[j+1]=gg/n;L[j+2]=b/n}
  const border=[];for(let x=0;x<W;x+=2){border.push(x,(H-1)*W+x)}for(let y=0;y<H;y+=2){border.push(y*W,y*W+W-1)}
  /* colores de fondo: agrupa los píxeles del borde y se queda con los grupos grandes */
  const groups=[];border.forEach(i=>{const p=[L[i*3],L[i*3+1],L[i*3+2]];let gq=groups.find(q=>Math.hypot(q.c[0]-p[0],q.c[1]-p[1],q.c[2]-p[2])<38);if(!gq){gq={c:p,n:0,s:[0,0,0]};groups.push(gq)}gq.n++;gq.s[0]+=p[0];gq.s[1]+=p[1];gq.s[2]+=p[2]});
  groups.forEach(q=>q.c=q.s.map(v=>v/q.n));const bgs=groups.filter(q=>q.n>border.length*.08).map(q=>q.c);if(!bgs.length)return null;
  /* fondo ya blanco (foto de tienda): no se recorta, el collage lo funde con su fondo blanco y la prenda queda intacta (zapatos, pañuelos…) */
  if(opt&&opt.skipWhite&&bgs.every(q=>q[0]>232&&q[1]>232&&q[2]>232))return null;
  let vs=0,vn=0;border.forEach(i=>{const p0=[L[i*3],L[i*3+1],L[i*3+2]];const q=bgs.reduce((m,c)=>Math.min(m,Math.hypot(c[0]-p0[0],c[1]-p0[1],c[2]-p0[2])),1e9);if(q<40){vs+=q*q;vn++}});const sd=Math.sqrt(vs/Math.max(1,vn));
  /* tolerancia según lo uniforme que sea el fondo: fondos lisos = recorte fino, para no comerse prendas claras */
  const TA=Math.max(14,Math.min(40,sd*3+10)),TB=TA+6,STEP=Math.max(6,Math.min(14,sd*2+5));
  const near=(i,T)=>{const a=L[i*3],b=L[i*3+1],cc=L[i*3+2];return bgs.some(q=>Math.hypot(q[0]-a,q[1]-b,q[2]-cc)<T)};
  const bg=new Uint8Array(N),st=[];border.forEach(i=>{if(near(i,TA)&&!bg[i]){bg[i]=1;st.push(i)}});
  while(st.length){const i=st.pop(),x=i%W,y=(i/W)|0;const nb=[x>0?i-1:-1,x<W-1?i+1:-1,y>0?i-W:-1,y<H-1?i+W:-1];
    for(const j of nb){if(j<0||bg[j])continue;const dj=Math.hypot(L[j*3]-L[i*3],L[j*3+1]-L[i*3+1],L[j*3+2]-L[i*3+2]);if(near(j,TB)&&dj<STEP){bg[j]=1;st.push(j)}}}
  let fg=0;for(let i=0;i<N;i++)if(!bg[i])fg++;if(fg<N*.12||fg>N*.96)return null;
  /* rellena agujeros pequeños dentro de la prenda y quita motas sueltas */
  const er=new Uint8Array(N);for(let i=0;i<N;i++)er[i]=bg[i];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;let s=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)s+=bg[i+dy*W+dx];er[i]=s>=5?1:0}
  /* borde suave: alfa según cuántos vecinos son fondo */
  let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;let s=0,n=0;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=H)continue;s+=er[yy*W+xx];n++}
    const a=Math.round(255*(1-s/n));d[i*4+3]=a;if(a>40){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
  if(x1<=x0||y1<=y0||(x1-x0)*(y1-y0)<N*.15)return null;
  {let solid=0,inb=0;for(let y=y0;y<=y1;y+=2)for(let x=x0;x<=x1;x+=2){inb++;if(d[(y*W+x)*4+3]>200)solid++}if(solid<inb*.3)return null}
  g.putImageData(im,0,0);
  const pad=Math.round(Math.max(x1-x0,y1-y0)*.04),cx=Math.max(0,x0-pad),cy=Math.max(0,y0-pad),cw=Math.min(W,x1+pad)-cx,ch=Math.min(H,y1+pad)-cy;
  const o=document.createElement('canvas');o.width=cw;o.height=ch;o.getContext('2d').drawImage(c,cx,cy,cw,ch,0,0,cw,ch);
  return await new Promise(r=>o.toBlob(r,'image/png'))}
window.espejoCutout=b=>cutout(b);
async function garmentPhoto(file){const b=await shrink(file,1200);let cut=null;try{cut=await cutout(b)}catch(e){}return{blob:cut||b,cut:!!cut,orig:b}}

function toast(m){let el=$('#toast');if(!el){el=document.createElement('div');el.id='toast';el.className='toast';document.body.appendChild(el)}el.textContent=m;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),2200)}
['pMin','pMax'].forEach(id=>$('#'+id).addEventListener('input',e=>{const v=Math.max(0,parseFloat(e.target.value)||0);if(id==='pMin')pMin=v;else pMax=v;clearTimeout(window._pt);window._pt=setTimeout(render,250)}));
$('#pClear').addEventListener('click',()=>{pMin=pMax=0;$('#pMin').value='';$('#pMax').value='';sOrd='ti';if(perf.tallas){perf.tallas={};ls.set('espejo_perfil',perf)}fillSizes();render();toast(t('f_cleared'))});
/* ---------- reconocer prendas en la foto del espejo (gratis, en el móvil) ---------- */
let vis=null,det=[],detSrc=null;
const getVis=()=>vis||(vis=import('./vision.js').catch(()=>null));
const ADJ={Negro:['negro','negra','negros','negras'],Blanco:['blanco','blanca','blancos','blancas'],Rojo:['rojo','roja','rojos','rojas'],Estampado:['estampado','estampada','estampados','estampadas'],Marrón:['marrón','marrón','marrones','marrones'],Gris:['gris','gris','grises','grises'],Azul:['azul','azul','azules','azules'],Verde:['verde','verde','verdes','verdes'],Denim:['vaquero','vaquera','vaqueros','vaqueras']};
function dName(d){const cn=TX.es.col_list[d.color]||'';if(LANG==='en')return (TX.en.col_list[d.color]||'')+' '+d.en.toLowerCase();
  if(cn==='Denim'&&/^Vaquero/.test(d.es))return d.es;const pl=/s$/.test(d.es.split(' ')[0]),f=ADJ[cn];return d.es+' '+(f?f[(d.fem?1:0)+(pl?2:0)]:cn.toLowerCase())}
function matchCloset(d){return closet.find(i=>i.categoria===d.cat&&(i.color===d.color||cdist(rgbOf(COLHEX[i.color]||'#888'),rgbOf(COLHEX[d.color]))<70))}
async function detect(blob){const box=$('#detect');if(!box)return;detSrc=blob;box.innerHTML=`<p class="small">${t('det_wait')}</p>`;
  try{const m=await getVis();if(!m)throw new Error('modelo');det=(await m.analyze(blob,COLHEX)).map((d,i)=>({...d,i,name:dName(d),use:true,same:matchCloset(d)}));}catch(e){box.innerHTML=`<p class="small">${t('det_fail')}</p>`;return}
  renderDetect()}
function candidates(d){const pool=sorted().filter(inZone),cats=d.cat==='bottom'||d.cat==='falda'?[d.cat]:d.cat==='top'?['top']:[d.cat],ref=rgbOf(COLHEX[d.color]||'#888');
  return pool.filter(p=>cats.includes(p.categoria)&&okUrl(p.img)&&!nogusta.has(p.id)).map(p=>[p,Math.max(0,1-cdist(rgbOf(colorOf((p.color||'')+' '+p.nombre)),ref)/380)*3+personal(p)*.3]).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x[0])}
const gsearch=d=>'https://www.google.com/search?tbm=shop&q='+encodeURIComponent(d.name);
function renderDetect(){const box=$('#detect');if(!det.length){box.innerHTML=`<p class="small">${t('det_none')}</p>`;return}
  box.innerHTML=`<h3 style="font-size:24px;margin:4px 0 6px">${t('det_h')}</h3><p class="small">${t('det_p')}</p><div class="dgrid">${det.map(d=>`<div class="dcard${d.use?'':' off'}"><div class="dimg"><img src="${d.url||(d.url=URL.createObjectURL(d.blob))}" alt=""></div>
    ${d.same?`<label class="small dsame"><input type="checkbox" data-dsame="${d.i}" ${d.useSame!==false?'checked':''}> ${esc(t('det_same',d.same.nombre))}</label>`:''}
    <input data-dname="${d.i}" value="${esc(d.name)}" aria-label="Nombre"><select data-dcat="${d.i}">${CATK.map(k=>`<option value="${k}" ${k===d.cat?'selected':''}>${esc(t('cat_'+k))}</option>`).join('')}</select>
    <button type="button" class="ol sm" data-duse="${d.i}">${d.use?t('det_skip'):t('det_keep')}</button>
    <input data-dbrand="${d.i}" value="${esc(d.marca||'')}" placeholder="${esc(t('brand_ph'))}" aria-label="${esc(t('brand_ph'))}">
    <button type="button" class="ol sm" data-dlens="${d.i}">${t('lens_btn')}</button></div>`).join('')}</div>
    <button type="button" class="sm" id="detSave">${t('det_save')}</button>`}
document.addEventListener('input',e=>{const el=e.target;if(el.dataset.dname)det[+el.dataset.dname].name=el.value;if(el.dataset.dbrand)det[+el.dataset.dbrand].marca=el.value;if(el.dataset.dcat){det[+el.dataset.dcat].cat=el.value;det[+el.dataset.dcat].same=matchCloset(det[+el.dataset.dcat]);renderDetect()}if(el.dataset.dsame)det[+el.dataset.dsame].useSame=el.checked});
document.addEventListener('click',async e=>{const b=e.target.closest('#detSave,[data-duse],[data-dlens]');if(!b)return;
  if(b.dataset.dlens){lensOpen(Promise.resolve(detSrc||det[+b.dataset.dlens].blob));return}
  if(b.dataset.duse){const d=det[+b.dataset.duse];d.use=!d.use;renderDetect();return}
  let n=0;for(const d of det){if(!d.use)continue;let it=d.same&&d.useSame!==false?d.same:null;
    if(!it){it=addItem(d.name,d.cat,d.color);if(!it)continue;await putPhoto('p_'+it.id,d.blob);it.foto=true;it.cut=true;it.auto=true;it.src='do_'+today();if((d.marca||'').trim())it.marca=d.marca.trim();saveCloset()}
    else if(!it.foto){await putPhoto('p_'+it.id,d.blob);it.foto=true;it.cut=true;saveCloset()}
    todayPick.add(it.id);n++}
  const k=today();diary[k]={...(diary[k]||{}),items:[...todayPick]};saveDiary();det=[];$('#detect').innerHTML=`<p class="simmsg ok">${esc(t('det_done',n))}</p>`;renderMirror();renderCloset()});
/* buscar la prenda en Google Lens: se comparte la foto con la app de Google (sin cuentas ni claves) */
function lensShare(id){const it=closet.find(i=>i.id===id)||{};lensOpen((async()=>(it.orig&&await getPhoto('o_'+id))||(it.src&&await getPhoto(it.src))||await getPhoto('p_'+id))())}
/* abre Google Lens directamente con la foto: con cuenta, se sube un momento a tu espacio privado y se abre Lens con un enlace temporal; sin cuenta, se comparte con la app de Google */
async function lensOpen(bp){const w=window.espejoLens&&window.espejoUser?window.open('about:blank','_blank'):null;const b=await bp;if(!b){if(w)w.close();return}if(w){try{const u=await window.espejoLens(b);if(u){const url='https://lens.google.com/uploadbyurl?url='+encodeURIComponent(u);w.location=url;return}}catch(e){}w.close()}
  const f=new File([b],'prenda.'+(b.type==='image/png'?'png':'jpg'),{type:b.type||'image/jpeg'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'Espejo'});return}catch(e){if(e&&e.name==='AbortError')return}}
  toast(t('lens_fallback'));window.open('https://lens.google.com/','_blank')}

/* ================= EXTRAS: revista, sorpréndeme, retos, tono, ¿me lo compro?, maleta, vender, portada y wrapped ================= */
let tono=ls.get('espejo_tono','carinosa'),surprise=0,insignias=ls.get('espejo_insignias',{});
const TONE={carinosa:{es:['¡Hoy vas a estar guapísim@! ','Mira qué bien: '],en:['You’ll look gorgeous today! ','Look at that: ']},sincera:{es:['',''],en:['','']},gamberra:{es:['Venga, que esto está criando polvo: ','Sin excusas: '],en:['Come on, this is gathering dust: ','No excuses: ']}};
const toneP=i=>(TONE[tono]||TONE.carinosa)[LANG==='en'?'en':'es'][i]||'';
/* --- foto de revista --- */
async function magazine(orig){try{const m=await getVis();if(!m||!m.lookbook)return;const lb=await m.lookbook(orig);if(!lb)return;const k=today();await putPhoto('d_'+k,lb);delete urls['d_'+k];renderShot();toast(t('mag_ok'))}catch(e){}}
/* --- sorpréndeme --- */
function surpriseLook(){const sh=a=>a.map(x=>[x,Math.random()]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]),by=c=>sh(closet.filter(i=>i.categoria===c));
  const tp=by('top'),bt=by('bottom').concat(by('falda')),dr=by('vestido');let base=[];
  if(tp.length&&bt.length&&(!dr.length||Math.random()<.6)){const a=tp[0];const b=bt.find(x=>!(CFAM[x.color]||[]).some(f=>!['dark','light','neutral','earth'].includes(f))||(CFAM[a.color]||[]).every(f=>['dark','light','neutral','earth'].includes(f)))||bt[0];base=[a,b]}else if(dr.length)base=[dr[0]];
  if(!base.length)return '';return [...base,by('abrigo')[0],by('calzado')[0],by('bolso')[0]].filter(Boolean)}
function renderSurprise(){const el=$('#surprise');if(!el)return;if(!surprise){el.innerHTML=`<button type="button" class="ol sm" data-surp="1">✦ ${t('surp_btn')}</button>`;return}
  const pz=surpriseLook();el.innerHTML=pz?`<h3>${t('surp_h')}</h3><p class="small">${esc(toneP(1))}${t('surp_p')}</p><div class="sgrid">${pz.map(i=>`<div class="sitem" data-sph="${esc(i.id)}"><span class="dot" style="background:${COLHEX[i.color]||'#a39181'}"></span>${esc(i.nombre)}</div>`).join('')}</div><button type="button" class="sm" data-surp="1">${t('surp_again')}</button> <button type="button" class="ol sm" data-surpwear="${pz.map(i=>i.id).join(',')}">${t('surp_wear')}</button>`:`<p class="small">${t('idea_need')}</p>`;
  (pz||[]).forEach(async i=>{const u=i.foto?await photoUrl('p_'+i.id):i.imgUrl;const el2=document.querySelector(`[data-sph="${i.id}"]`);if(u&&el2)el2.insertAdjacentHTML('afterbegin',`<img src="${esc(u)}" alt="" referrerpolicy="no-referrer">`)})}
/* --- retos semanales --- */
function weekDays(){const d=new Date(),dow=(d.getDay()+6)%7,out=[];for(let i=0;i<=dow;i++){const x=new Date(d);x.setDate(d.getDate()-dow+i);out.push(x.toISOString().slice(0,10))}return out}
function retos(){const wk=weekDays(),days=wk.filter(d=>diary[d]&&(diary[d].items||[]).length),itm=id=>closet.find(i=>i.id===id)||{};
  const sinNegro=days.filter(d=>!(diary[d].items||[]).some(id=>itm(id).color===0)).length;
  const acc=new Set();days.forEach(d=>(diary[d].items||[]).forEach(id=>{if(['accesorio','bolso'].includes(itm(id).categoria))acc.add(id)}));
  const combos={};Object.values(diary).forEach(e=>{const its=e.items||[];its.forEach(id=>{(combos[id]=combos[id]||new Set()).add([...its].sort().join('+'))})});
  const rep=Math.max(0,...Object.values(combos).map(s=>s.size));
  return [['sinnegro',sinNegro,5],['accesorio',acc.size,5],['repite',rep,5]]}
function renderRetos(){const el=$('#retos');if(!el)return;const wk=weekDays()[0],R=retos();let nuevo=false;
  R.forEach(([id,v,goal])=>{const key=id+'_'+wk;if(v>=goal&&!insignias[key]){insignias[key]=today();nuevo=true}});if(nuevo){ls.set('espejo_insignias',insignias);toast(t('badge_new'))}
  const total=Object.keys(insignias).length;
  el.innerHTML=`<h3>${t('ret_h')}</h3>${R.map(([id,v,goal])=>`<div class="reto"><div><b>${t('ret_'+id)}</b><span class="small"> ${Math.min(v,goal)}/${goal}</span></div><div class="bar"><span style="width:${Math.min(100,v/goal*100)}%"></span></div>${v>=goal?`<span class="badge2">★ ${t('ret_done')}</span>`:''}</div>`).join('')}<p class="small">${t('ret_total',total)}</p>`}
/* --- ¿me lo compro? (en el buscador por foto) --- */
const USES={top:40,bottom:50,falda:25,vestido:15,abrigo:60,calzado:80,bolso:100,accesorio:60};
function buyVerdict(cat,cols,price){const harmonic=i=>{const f=CFAM[i.color]||[];return i.color===8||f.some(x=>['dark','light','neutral','earth'].includes(x))||cols.some(c=>c.i===i.color)};
  const n=c=>closet.filter(i=>c.includes(i.categoria)&&harmonic(i)).length;
  let looks=cat==='top'?n(['bottom','falda']):cat==='bottom'||cat==='falda'?n(['top']):cat==='vestido'?Math.max(1,n(['calzado']))*Math.max(1,n(['abrigo'])):cat==='calzado'||cat==='bolso'||cat==='accesorio'?n(['top'])*Math.max(1,n(['bottom','falda']))+n(['vestido']):cat==='abrigo'?n(['top'])+n(['vestido']):0;
  const cpu=price>0?price/(USES[cat]||30):0;const has=simCloset(cols).length>0;
  const v=has?'think':(looks>=3&&(!price||cpu<=3))?'yes':'maybe';return{looks,cpu,v}}
/* --- maleta y eventos --- */
function planTrip(q){const d=+((q.match(/(\d+)\s*(d[ií]as|days|noches|nights)/i)||[])[1]||3),L=q.toLowerCase(),beach=/playa|beach|verano|summer|ibiza|caribe/.test(L),cold=/nieve|snow|invierno|winter|fr[ií]o|cold|esqu/.test(L),fancy=/boda|wedding|evento|event|gala|cena|dinner|fiesta|party/.test(L);
  const pick=(c,k)=>closet.filter(i=>c.includes(i.categoria)).sort((a,b)=>wornStats(b.id).n-wornStats(a.id).n).slice(0,k);
  const tops=pick(['top'],Math.max(2,Math.ceil(d*.6))),bots=pick(['bottom','falda'],Math.max(1,Math.ceil(d*.35))),dres=pick(['vestido'],fancy||beach?Math.max(1,Math.ceil(d*.3)):Math.ceil(d*.15)),shoes=pick(['calzado'],d>4?3:2),bags=pick(['bolso'],fancy?2:1),coats=cold||!beach?pick(['abrigo'],1):[];
  const items=[...tops,...bots,...dres,...shoes,...bags,...coats],looks=tops.length*bots.length+dres.length;
  const miss=[];if(!tops.length)miss.push('top');if(!bots.length)miss.push('bottom');if((fancy||beach)&&!dres.length)miss.push('vestido');if(!shoes.length)miss.push('calzado');if(cold&&!coats.length)miss.push('abrigo');if(!bags.length)miss.push('bolso');
  return{d,items,looks,miss}}
function renderTrip(q){const el=$('#tripRes');if(!q){el.innerHTML='';return}const r=planTrip(q);
  const sug=r.miss.map(k=>sorted().filter(p=>inZone(p)&&p.categoria===k&&!nogusta.has(p.id))[0]).filter(Boolean);
  el.innerHTML=`<p><b>${t('trip_sum',r.items.length,r.looks,r.d)}</b></p><div class="pick">${r.items.map(i=>`<span class="pick-i" style="display:inline-flex;gap:6px;align-items:center;border:1px solid var(--line);background:#fff;padding:6px 10px;font-size:13px"><span class="dot" style="background:${COLHEX[i.color]||'#a39181'}"></span>${esc(i.nombre)}</span>`).join('')}</div>${r.miss.length?`<p class="small" style="margin-top:12px">${t('trip_miss',r.miss.map(k=>t('cat_'+k).toLowerCase()).join(', '))}</p>${sug.length?`<div class="hscroll">${sug.map(card).join('')}</div>`:''}`:''}`}
/* --- vende lo que no usas --- */
function forgotten(){const td=today();return closet.filter(i=>!i.keep&&(()=>{const w=wornStats(i.id);if(w.last)return daysBetween(w.last,td)>60;return i.creado&&daysBetween(i.creado,td)>60})())}
function renderSell(){const el=$('#sell');if(!el)return;const f=forgotten();el.innerHTML=f.length?`<h3>${t('sell_h')}</h3><p class="small">${t('sell_p',f.length)}</p>${f.map(i=>`<div class="sellrow"><span>${i.marca?`<span class="brand">${esc(i.marca)}</span> `:''}${esc(i.nombre)}</span><span><button type="button" class="sm" data-sell="${esc(i.id)}">${t('sell_btn')}</button> <button type="button" class="ol sm" data-keep="${esc(i.id)}">${t('sell_keep')}</button></span></div>`).join('')}`:''}
async function sellItem(id){const it=closet.find(i=>i.id===id);if(!it)return;const txt=`${it.marca?it.marca+' · ':''}${it.nombre}\n${t('sell_txt')}`;try{await navigator.clipboard.writeText(txt)}catch(e){}
  const b=(it.orig&&await getPhoto('o_'+id))||(it.foto&&await getPhoto('p_'+id));
  if(b){const f=new File([b],'prenda.jpg',{type:b.type||'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:txt});toast(t('sell_copied'));return}catch(e){if(e&&e.name==='AbortError')return}}}
  toast(t('sell_copied'));window.open('https://www.vinted.es/items/new','_blank')}
/* --- portada del mes y Espejo Wrapped (imagen para stories) --- */
/* --- portada del mes y Espejo Wrapped: diseño editorial con el óvalo del espejo como motivo --- */
const CREAM='#f4efe7',INK='#1c1b19',CHOC='#4a2d1f',GOLD='#b8925a';
async function storyData(kind){const td=today(),y=td.slice(0,4),m=td.slice(0,7),mi=+m.slice(5)-1;
  const days=Object.keys(diary).filter(d=>kind==='mes'?d.startsWith(m):d.startsWith(y)).filter(d=>(diary[d].items||[]).length||diary[d].foto).sort();
  const cnt={},cc={};days.forEach(d=>(diary[d].items||[]).forEach(id=>{cnt[id]=(cnt[id]||0)+1;const it=closet.find(i=>i.id===id);if(it)cc[it.color]=(cc[it.color]||0)+1}));
  const mvpId=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0],mvp=closet.find(i=>i.id===mvpId),tc=Object.keys(cc).sort((a,b)=>cc[b]-cc[a])[0];
  let best=0,run=0,prev=null;days.forEach(d=>{run=prev&&daysBetween(prev,d)===1?run+1:1;best=Math.max(best,run);prev=d});
  return{y,mi,days,mvp,mvpN:cnt[mvpId]||0,colName:tc!=null?t('col_list')[tc]:'—',colHex:tc!=null?COLHEX[tc]:'#a39181',best}}
async function canvasKit(){try{await Promise.all(['italic 400 100px "Cormorant Garamond"','500 100px "Cormorant Garamond"','400 30px Jost','500 30px Jost'].map(f=>document.fonts.load(f)))}catch(e){}
  const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  const K={c,g,W,H,serif:(sz,it=true,wt=400)=>`${it?'italic ':''}${wt} ${sz}px "Cormorant Garamond", Georgia, serif`,sans:(sz,wt=400)=>`${wt} ${sz}px Jost, Helvetica, sans-serif`};
  K.sp=(txt,x,yy,sp,al='center')=>{const ch=[...txt],w=ch.reduce((a,c2)=>a+g.measureText(c2).width+sp,0)-sp;let cx=al==='center'?x-w/2:al==='right'?x-w:x;g.textAlign='left';ch.forEach(c2=>{g.fillText(c2,cx,yy);cx+=g.measureText(c2).width+sp})};
  K.fit=(txt,max,size,font)=>{let z=size;g.font=font(z);while(g.measureText(txt).width>max&&z>24){z-=4;g.font=font(z)}return z};
  K.oval=(cx,cy,rx,ry)=>{g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,Math.PI*2)};
  K.img=async(key,url,x,yy,w,h,clip)=>{let im=null;try{if(key){const b=await getPhoto(key);if(b)im=await decodeImg(b)}else if(url){im=await new Promise((r,j)=>{const a=new Image();a.crossOrigin='anonymous';a.referrerPolicy='no-referrer';a.onload=()=>r(a);a.onerror=j;a.src=url})}}catch(e){}if(!im)return false;
    const iw=im.width||im.naturalWidth,ih=im.height||im.naturalHeight,s2=Math.max(w/iw,h/ih);g.save();if(clip)clip();else{g.beginPath();g.rect(x,yy,w,h)}g.clip();g.drawImage(im,x+(w-iw*s2)/2,yy+(h-ih*s2)/2,iw*s2,ih*s2);g.restore();return true};
  K.grain=()=>{g.save();g.globalAlpha=.04;for(let i=0;i<9000;i++){g.fillStyle=Math.random()<.5?'#000':'#fff';g.fillRect(Math.random()*W,Math.random()*H,2,2)}g.restore()};
  K.blob=()=>new Promise(r=>c.toBlob(r,'image/png'));return K}
async function coverMonth(){const D=await storyData('mes'),K=await canvasKit(),{g,W,H}=K;
  g.fillStyle=CREAM;g.fillRect(0,0,W,H);
  const ph=D.days.filter(d=>diary[d].foto).reverse();let ok=false;for(const d of ph){if(await K.img('d_'+d,null,0,0,W,H)){ok=true;break}}
  if(!ok){g.fillStyle=D.colHex;K.oval(W/2,H*.56,390,620);g.fill()}
  const top=g.createLinearGradient(0,0,0,520);top.addColorStop(0,'rgba(28,20,14,.42)');top.addColorStop(1,'rgba(28,20,14,0)');g.fillStyle=top;g.fillRect(0,0,W,520);
  const bot=g.createLinearGradient(0,H-760,0,H);bot.addColorStop(0,'rgba(28,20,14,0)');bot.addColorStop(1,'rgba(28,20,14,.62)');g.fillStyle=bot;g.fillRect(0,H-760,W,760);
  const fg=ok?CREAM:INK;g.fillStyle=fg;
  g.font=K.sans(22,500);K.sp(`Nº ${D.mi+1}`,70,92,6,'left');K.sp(`${t('months')[D.mi].toUpperCase()} ${D.y}`,W-70,92,6,'right');
  const z=K.fit('Espejo',W-110,330,sz=>K.serif(sz));g.font=K.serif(z);g.textAlign='center';g.fillText('Espejo',W/2,130+z*.72);
  g.font=K.sans(22,500);K.sp(t('cv_tag').toUpperCase(),W/2,150+z*.72+46,8);
  /* titulares */
  g.textAlign='left';const bx=70;let by=H-470;
  g.font=K.sans(22,500);g.fillStyle=ok?'rgba(244,239,231,.8)':'#6b6259';K.sp(t('cv_kick').toUpperCase(),bx,by,6,'left');
  g.fillStyle=fg;g.font=K.serif(120);g.fillText(`${D.days.length} outfits`,bx-4,by+118);
  g.fillRect(bx,by+160,60,2);
  g.font=K.serif(52);g.fillText(t('cv_col',D.colName),bx,by+240);
  if(D.mvp){const nm=t('cv_mvp',D.mvp.nombre);const fz=K.fit(nm,W-2*bx,52,sz=>K.serif(sz));g.font=K.serif(fz);g.fillText(nm,bx,by+310)}
  g.fillStyle=D.colHex;K.oval(W-120,by+222,22,30);g.fill();g.strokeStyle=fg;g.lineWidth=1.5;g.stroke();
  /* código de barras, como en las revistas */
  g.fillStyle=fg;let x=W-250;for(let i=0;i<46;i++){const w=[2,3,5][(i*7+D.days.length)%3];if(i%2===0)g.fillRect(x,H-120,w,56);x+=w+1}
  
  return [await K.blob()]}
async function wrappedSlides(){const D=await storyData('wrapped'),out=[];
  /* 1. portada */
  {const K=await canvasKit(),{g,W,H}=K;g.fillStyle=CHOC;g.fillRect(0,0,W,H);K.grain();g.strokeStyle=GOLD;g.lineWidth=3;K.oval(W/2,H/2,400,640);g.stroke();g.lineWidth=1;K.oval(W/2,H/2,420,662);g.stroke();
   g.fillStyle=GOLD;g.font=K.sans(24,500);K.sp('ESPEJO WRAPPED',W/2,H/2-300,10);g.fillStyle=CREAM;g.font=K.serif(150);g.textAlign='center';g.fillText(t('wr_your'),W/2,H/2-40);g.font=K.serif(260);g.fillText(D.y,W/2,H/2+200);
   g.fillStyle=GOLD;g.font=K.sans(22,500);K.sp(t('wr_swipe').toUpperCase(),W/2,H-150,8);out.push(await K.blob())}
  /* 2. looks */
  {const K=await canvasKit(),{g,W,H}=K;g.fillStyle=CREAM;g.fillRect(0,0,W,H);K.grain();g.fillStyle=CHOC;K.oval(W/2,H/2+40,380,600);g.fill();
   g.fillStyle='#6b6259';g.font=K.sans(26,500);K.sp(t('wr_l1').toUpperCase(),W/2,300,8);g.fillStyle=CREAM;g.textAlign='center';const z=K.fit(String(D.days.length),640,420,sz=>K.serif(sz));g.font=K.serif(z);g.fillText(String(D.days.length),W/2,H/2+40+z*.33);
   g.font=K.serif(64);g.fillText(t('wr_l2'),W/2,H/2+330);g.fillStyle='#6b6259';g.font=K.serif(48);g.fillText(t('wr_l3',D.best),W/2,H-200);out.push(await K.blob())}
  /* 3. color */
  {const K=await canvasKit(),{g,W,H}=K,lt=light(D.colHex),fg=lt?INK:CREAM;g.fillStyle=D.colHex;g.fillRect(0,0,W,H);K.grain();g.strokeStyle=fg;g.globalAlpha=.5;g.lineWidth=2;K.oval(W/2,H/2,400,640);g.stroke();g.globalAlpha=1;
   g.fillStyle=fg;g.font=K.sans(26,500);K.sp(t('wr_c1').toUpperCase(),W/2,H/2-260,8);g.textAlign='center';const z=K.fit(D.colName,820,260,sz=>K.serif(sz));g.font=K.serif(z);g.fillText(D.colName,W/2,H/2+z*.3);
   g.font=K.serif(52);g.fillText(t('wr_c2'),W/2,H/2+300);out.push(await K.blob())}
  /* 4. prenda MVP */
  {const K=await canvasKit(),{g,W,H}=K;g.fillStyle=CREAM;g.fillRect(0,0,W,H);K.grain();g.fillStyle='#6b6259';g.font=K.sans(26,500);K.sp(t('wr_mvp').toUpperCase(),W/2,260,8);
   const cx=W/2,cy=820,rx=330,ry=470;g.fillStyle=D.mvp&&!D.mvp.foto&&!D.mvp.imgUrl?(COLHEX[D.mvp.color]||'#ebe3d7'):'#ebe3d7';K.oval(cx,cy,rx,ry);g.fill();
   if(D.mvp){await K.img(D.mvp.foto?'p_'+D.mvp.id:null,D.mvp.imgUrl,cx-rx,cy-ry,rx*2,ry*2,()=>K.oval(cx,cy,rx,ry))}
   g.strokeStyle=GOLD;g.lineWidth=3;K.oval(cx,cy,rx+18,ry+18);g.stroke();
   g.fillStyle=INK;g.textAlign='center';const nm=D.mvp?D.mvp.nombre:'—',z=K.fit(nm,W-140,96,sz=>K.serif(sz));g.font=K.serif(z);g.fillText(nm,W/2,1480);
   if(D.mvp){g.fillStyle='#6b6259';g.font=K.serif(52);g.fillText(t('wr_times',D.mvpN),W/2,1560)}out.push(await K.blob())}
  /* 5. resumen para compartir */
  {const K=await canvasKit(),{g,W,H}=K;g.fillStyle=CHOC;g.fillRect(0,0,W,H);K.grain();g.strokeStyle=GOLD;g.lineWidth=2;K.oval(W/2,H/2,420,680);g.stroke();
   g.fillStyle=GOLD;g.font=K.sans(24,500);K.sp(`ESPEJO WRAPPED ${D.y}`,W/2,H/2-520,8);
   const rows=[[t('wr_s1'),String(D.days.length)],[t('wr_s2'),D.colName],[t('wr_s3'),D.mvp?D.mvp.nombre:'—'],[t('wr_s4'),t('wr_days',D.best)]];
   rows.forEach(([a,b],i)=>{const yy=H/2-360+i*200;g.fillStyle=GOLD;g.font=K.sans(22,500);K.sp(a.toUpperCase(),W/2,yy,6);g.fillStyle=CREAM;g.textAlign='center';const z=K.fit(b,660,92,sz=>K.serif(sz));g.font=K.serif(z);g.fillText(b,W/2,yy+100)});
   g.fillStyle=D.colHex;K.oval(W/2,H/2+470,26,36);g.fill();out.push(await K.blob())}
  return out}
async function showStory(kind){const blobs=kind==='mes'?await coverMonth():await wrappedSlides(),files=blobs.map((b,i)=>new File([b],`espejo-${kind}-${i+1}.png`,{type:'image/png'})),urls2=blobs.map(b=>URL.createObjectURL(b));
  const box=$('#quiz');box.innerHTML=`<div class="qcard storycard"><div class="storyrail">${urls2.map(u=>`<img src="${u}" alt="">`).join('')}</div>${urls2.length>1?`<p class="small" style="text-align:center;margin:8px 0 0">${t('wr_hint')}</p>`:''}<div class="qnav"><button type="button" class="ol sm" data-closeq="1">${t('close')}</button><button type="button" class="sm" id="storyShare">${t('share')}</button></div></div>`;box.hidden=false;
  $('#storyShare').onclick=async()=>{const rail=document.querySelector('.storyrail'),idx=Math.round(rail.scrollLeft/rail.clientWidth),f=files[idx]||files[0];if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(e){}}else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click()}}}
function renderExtras(){renderSurprise();renderRetos();renderSell();const ts=$('#tonoSel');if(ts)ts.value=tono}

$('#tonoSel').addEventListener('change',e=>{tono=e.target.value;ls.set('espejo_tono',tono);renderMirror()});
document.addEventListener('change',e=>{if(e.target.id==='buyPrice'&&simData){simData.price=+e.target.value||0;renderSim()}});
/* ---------- Crea tu look: plantilla fija con huecos, prendas de tu armario o de Chollos ---------- */

/* ideas de nombre para tu estilismo, según sus prendas, colores y estilo */
function nameIdeas(pz){if(pz.length<2)return [];const cols=[...new Set(pz.map(p=>{const c=(p.own?p.color:(p.color||'')).toString().toLowerCase().split(/[ /]/)[0];return c}).filter(c=>c&&c.length>2))].slice(0,2);
  const sty={};pz.forEach(p=>matchStyles(p).forEach(id=>sty[id]=(sty[id]||0)+1));const st=Object.keys(sty).sort((a,b)=>sty[b]-sty[a])[0],stn=st?sName(STYLES.find(x=>x.id===st)):'';
  const star=pz.find(p=>p.categoria==='vestido')||pz.find(p=>p.categoria==='top')||pz[0],sw=(nm(star).split(' ')[0]||'').toLowerCase();
  const plan=LANG==='en'?['Sunday','Brunch','Date night','Office','City walk','Friday']:['Domingo','Brunch','Cena','Oficina','Paseo','Viernes'];
  const h=[...pz.map(p=>p.id).join('')].reduce((a,c)=>a+c.charCodeAt(0),0),pl=plan[h%plan.length],pl2=plan[(h+3)%plan.length];
  const out=LANG==='en'?[cols[0]?`${pl} in ${cols[0]}`:'',stn?`${stn} mood`:'',cols[1]?`${cols[0]} & ${cols[1]}`:'',sw?`The ${sw} look`:'',`${pl2} plan`]
    :[cols[0]?`${pl} en ${cols[0]}`:'',stn?`Modo ${stn.toLowerCase()}`:'',cols[1]?`${cols[0][0].toUpperCase()+cols[0].slice(1)} y ${cols[1]}`:'',sw?`El look del ${sw}`:'',`Plan de ${pl2.toLowerCase()}`];
  return [...new Set(out.filter(Boolean))].slice(0,4)}
const SLOTS=['top','bottom','vestido','chaqueta','abrigo','calzado','bolso','accesorio'];let crPick={},crSlot='top',crSrc='armario',crName='',crOcc='todo';
function crItems(){return SLOTS.map(k=>crPick[k]).filter(Boolean).map(x=>x.src==='w'?(()=>{const i=closet.find(c=>c.id===x.id);return i?ownItem(i):null})():all.find(p=>p.id===x.id)).filter(Boolean)}
const slotCats=k=>k==='bottom'?['bottom','falda']:[k];
async function renderCreator(){const box=$('#crear');if(!box)return;await warmClosetUrls();const pz=crItems();
  const opts=crSrc==='armario'?closet.filter(i=>slotCats(crSlot).includes(i.categoria)).map(i=>({key:'w|'+i.id,p:ownItem(i)})):sorted().filter(p=>inZone(p)&&slotCats(crSlot).includes(p.categoria)&&!nogusta.has(p.id)).slice(0,40).map(p=>({key:'c|'+p.id,p}));
  box.innerHTML=`<h2 style="font-size:30px;margin:0 0 4px">${t('cr_h')}</h2><p class="small">${t('cr_p')}</p><div class="crmodes">${[['w','crm_w'],['c','crm_c'],['mix','crm_mix'],['anchor','crm_anchor']].map(([k,l])=>`<button type="button" class="ol sm" data-crauto="${k}">${t(l)}</button>`).join('')}</div>${crAnchorMsg?`<p class="small tipday">${t('crm_anchor_p')}</p>`:''}
  <div class="crgrid"><div class="crprev">${pz.length?collage(pz):`<div class="board crempty"><span>${t('cr_empty')}</span></div>`}</div>
  <div><div class="crslots">${SLOTS.map(k=>{const x=crPick[k];return `<button type="button" class="crslot${k===crSlot?' on':''}${x?' full':''}" data-crslot="${k}"><b>${esc(t('slot_'+k))}</b>${x?`<span>${esc((pz.find(p=>p.id===(x.src==='w'?'w:'+x.id:x.id))||{}).nombre||'')}</span><i data-crclear="${k}">×</i>`:`<span>${t('cr_add')}</span>`}</button>`}).join('')}</div>
  <div class="chips" style="margin:14px 0 8px">${['armario','chollos'].map(k=>`<button type="button" data-crsrc="${k}" aria-pressed="${crSrc===k}">${t('cr_src_'+k)}</button>`).join('')}</div>
  <div class="crlist">${opts.length?opts.map(o=>`<button type="button" class="cand" data-crpick="${esc(o.key)}"><span class="cimg">${pic(o.p)}</span><span>${esc(o.p.marca||o.p.nombre)}</span>${o.p.own?'':`<span class="cpr">${money(Number(o.p.precioEUR)||0)}</span>`}</button>`).join(''):`<p class="small">${crSrc==='armario'?t('cr_none_closet'):t('cr_none_shop')}</p>`}</div>
  ${pz.length>=2?`<p class="small" style="margin:14px 0 6px">${t('cr_occ')}</p><div class="chips crideas">${['todo','cena','oficina','finde','evento'].map(k=>`<button type="button" data-crocc="${k}" aria-pressed="${crOcc===k}">${esc(k==='todo'?t('cr_occ_any'):t('occ_'+k))}</button>`).join('')}</div><p class="small" style="margin:10px 0 6px">${t('cr_ideas')}</p><div class="chips crideas">${nameIdeas(pz).map(n=>`<button type="button" data-crname="${esc(n)}" aria-pressed="${crName===n}">${esc(n)}</button>`).join('')}</div>`:''}<div class="addf" style="margin-top:8px"><input id="crName" maxlength="60" value="${esc(crName)}" placeholder="${esc(t('cr_name'))}"><button type="button" class="sm" id="crSave" ${pz.length>=2?'':'disabled'}>${t('cr_save')}</button></div></div></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-crslot],[data-crsrc],[data-crpick],[data-crclear],#crSave,[data-ptab],[data-crname],[data-crocc],[data-crauto]');
  if(b&&b.dataset.crauto){const m=b.dataset.crauto;if(m==='anchor'){crPick={};crAnchorMsg=true;renderCreator();return}crAnchorMsg=false;crAuto(m);return}
  if(b&&b.dataset.crocc){crOcc=b.dataset.crocc;renderCreator();return}if(!b)return;
  if(b.dataset.ptab){e.preventDefault();setPtab(b.dataset.ptab);return}

  if(b.dataset&&e.target.closest('[data-crname]')){crName=e.target.closest('[data-crname]').dataset.crname;renderCreator();return}
  if(e.target.dataset.crclear){delete crPick[e.target.dataset.crclear];renderCreator();return}
  if(b.dataset.crslot){crSlot=b.dataset.crslot;renderCreator();return}
  if(b.dataset.crsrc){crSrc=b.dataset.crsrc;renderCreator();return}
  if(b.dataset.crpick){const[src,id]=b.dataset.crpick.split('|');crPick[crSlot]={src:src==='w'?'w':'c',id};if(crAnchorMsg){crAnchorMsg=false;const k0=crSlot,it=src==='w'?(()=>{const i=closet.find(c=>c.id===id);return i?ownItem(i):null})():all.find(p=>p.id===id);crAuto('mix',{[k0]:{src:src==='w'?'w':'c',id,p:it}});return}if(crSlot==='vestido'){delete crPick.top;delete crPick.bottom}if(crSlot==='top'||crSlot==='bottom')delete crPick.vestido;const nx=SLOTS.find(k=>!crPick[k]&&!(crPick.vestido&&(k==='top'||k==='bottom'))&&!(crPick.top&&k==='vestido'));if(nx)crSlot=nx;renderCreator();return}
  if(b.id==='crSave'){const items=SLOTS.map(k=>crPick[k]).filter(Boolean);const k='u:'+items.map(x=>x.src+x.id).sort().join('+');if(!looksFav.some(x=>x.k===k))looksFav.unshift(snapLook({k,custom:true,items,occ:crOcc,t:($('#crName').value||'').trim()||nameIdeas(crItems())[0]||t('cr_mine'),d:today()}));ls.set('espejo_looksfav',looksFav);crPick={};crName='';crSlot='top';crOcc='todo';toast(t('cr_saved'));renderCreator();lkCache=null;render()}});
document.addEventListener('input',e=>{if(e.target.id==='crName')crName=e.target.value});
let ptab='looks';function setPtab(k){ptab=k;document.querySelectorAll('[data-psec]').forEach(el=>el.hidden=el.dataset.psec!==k);document.querySelectorAll('[data-ptab]').forEach(a=>a.dataset.ptab===k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(k==='crear')renderCreator();if(k==='votar')document.dispatchEvent(new Event('espejo-votar'))}

/* crear outfit automático: con tu armario, con chollos, mezcla, o partiendo de una prenda que elijas */
let crAnchorMsg=false;
function crAuto(mode,keep){const fromW=k=>closet.filter(i=>slotCats(k).includes(i.categoria)).map(i=>({src:'w',id:i.id,p:ownItem(i)}));
  const fromC=k=>sorted().filter(p=>inZone(p)&&slotCats(k).includes(p.categoria)&&!nogusta.has(p.id)&&p.foto!=='modelo').slice(0,25).map(p=>({src:'c',id:p.id,p}));
  const pool=k=>{const a=mode==='w'?fromW(k):mode==='c'?fromC(k):[...fromW(k),...fromC(k)];return a.sort(()=>Math.random()-.5)};
  const pick={...(keep||{})},chosen=()=>Object.values(pick).map(x=>x.p).filter(Boolean),ok=(k,c)=>{const b=chosen();if(!b.length)return 1;const f=famOf((c.p.color||'')+' '+c.p.nombre),bf=b.flatMap(p=>famOf((p.color||'')+' '+p.nombre)),NEU=['neutral','dark','light','earth'];return f.every(x=>NEU.includes(x))||f.some(x=>bf.includes(x))||bf.every(x=>NEU.includes(x))};
  const take=k=>{if(pick[k])return;const c=pool(k).find(c=>ok(k,c))||pool(k)[0];if(c)pick[k]=c};
  const dressFirst=pick.vestido||(!pick.top&&!pick.bottom&&Math.random()<.4&&pool('vestido').length);
  if(dressFirst)take('vestido');else{take('top');take('bottom')}
  ['calzado','bolso'].forEach(take);if(Math.random()<.6)take(Math.random()<.5?'chaqueta':'abrigo');if(Math.random()<.4)take('accesorio');
  crPick={};Object.entries(pick).forEach(([k,x])=>crPick[k]={src:x.src,id:x.id});crName='';renderCreator()}
/* inicio: avance del primer look */
function renderMyOutfits(){const el=$('#myOutfits');if(!el)return;const L=looksFav.filter(x=>x.custom);
  el.innerHTML=L.length?`<h2 class="because" style="font-size:34px;margin-top:30px">${t('my_out_h')}</h2><div class="lgrid">${L.map(x=>{const pz=resolveLook(x),own=x.items.every(i=>i.src==='w');return pz.length?`<div><div class="lookwrap">${collage(pz)}<button type="button" class="fav lookfav" data-lookfav="${esc(x.k)}" aria-pressed="true" aria-label="${esc(t('look_save'))}">${heart}</button></div><p style="margin:8px 0 2px;font-family:'Cormorant Garamond',serif;font-size:22px;font-style:italic">${esc(x.t||'')}</p>${own?`<button type="button" class="ol sm" data-surpwear="${x.items.map(i=>i.id).join(',')}">${t('surp_wear')}</button>`:''}</div>`:''}).join('')}</div>`:''}
function renderHomeLook(looks){renderMyOutfits();const el=$('#homeLook');if(!el)return;const l=looks[0];el.innerHTML=l?`<div class="hlk"><div>${collage(l.pz)}</div><div><span class="kick">${t('hl_k')}</span><h2>${esc(l.titulo)}</h2><p>${esc(l.texto)}</p><a class="btn" href="#probador">${t('hl_go')}</a></div></div>`:''}

/* ================= HOY: el tiempo + qué ponerte con tu armario ================= */
const CAPS={ES:['Madrid',40.42,-3.70],PT:['Lisboa',38.72,-9.14],FR:['París',48.86,2.35],IT:['Roma',41.90,12.50],DE:['Berlín',52.52,13.40],NL:['Ámsterdam',52.37,4.90],IE:['Dublín',53.35,-6.26],GB:['Londres',51.51,-0.13],US:['Nueva York',40.71,-74.01],MX:['Ciudad de México',19.43,-99.13],CO:['Bogotá',4.71,-74.07],PA:['Panamá',8.98,-79.52],AR:['Buenos Aires',-34.60,-58.38],CL:['Santiago',-33.45,-70.67],AU:['Sídney',-33.87,151.21],AE:['Dubái',25.20,55.27]};
let wx=null,hoyN=0;const city=()=>ls.get('espejo_ciudad',null)||(c=>({n:c[0],lat:c[1],lon:c[2]}))(CAPS[CC]||CAPS.ES);
async function loadWx(){const c=city();try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=1`);const d=await r.json();
  wx={c:c.n,now:Math.round(d.current.temperature_2m),max:Math.round(d.daily.temperature_2m_max[0]),min:Math.round(d.daily.temperature_2m_min[0]),rain:(d.daily.precipitation_probability_max[0]||0)>=50,code:d.current.weather_code};}catch(e){wx={c:c.n,err:1}}renderHoy()}
const wxIcon=w=>w.rain?'☂':w.code<=1?'☀':w.code<=3?'⛅':w.code>=71&&w.code<=77?'❄':'☁';
function wxLook(){const own=looksFav.filter(x=>x.custom&&x.items.every(i=>i.src==='w')).map(x=>x.items.map(i=>closet.find(c=>c.id===i.id)).filter(Boolean)).filter(a=>a.length>=2);if(own.length&&hoyN%3===1)return own[(hoyN/3|0)%own.length];if(!wx||wx.err)return surpriseLook();const T0=wx.max,cold=T0<14,hot=T0>=23,rx=(i,re)=>re.test(i.nombre)?1:0;
  const pickc=(cats,pref,av)=>{const L=closet.filter(i=>cats.includes(i.categoria)&&!(av&&av.test(i.nombre))).map(i=>[i,(pref?rx(i,pref)*3:0)+Math.random()*1.5+((hoyN*7+i.id.length)%5)/10]).sort((a,b)=>b[1]-a[1]);return L.length?L[0][0]:null};
  let base=[];const dr=hot?pickc(['vestido'],/lino|algod|corto|mini|midi|tirantes/i):pickc(['vestido'],cold?/punto|lana|largo/i:null);
  const tp=pickc(['top'],cold?/jersey|punto|lana|cachemir|sudadera|knit|wool/i:hot?/camiseta|top|tirantes|lino|blusa/i:null),bt=pickc(hot?['falda','bottom']:['bottom','falda'],cold?/vaquero|pantal/i:hot?/falda|short|lino/i:null);
  if(dr&&(!tp||!bt||(hot&&Math.random()<.6)||(hoyN%3===2)))base=[dr];else if(tp&&bt)base=[tp,bt];else if(dr)base=[dr];if(!base.length)return null;
  const co=(cold||(wx.rain&&T0<22)||T0<18)?pickc(['abrigo'],wx.rain?/gabardina|trench|impermeable|chaqueta/i:cold?/abrigo|lana|plumas|coat/i:null):null;
  const sh=pickc(['calzado'],cold||wx.rain?/bota|botin|boot/i:hot?/sandal|bailarina|mocas/i:null,wx.rain?/ante|suede|sandal/i:null);
  return [...base,co,sh,pickc(['bolso'],null)].filter(Boolean)}
function wxText(){if(!wx||wx.err)return t('wx_none');const T0=wx.max;return T0<8?t('wx_cold2'):T0<14?t('wx_cold'):T0<18?t('wx_cool'):T0<23?t('wx_mild'):t('wx_hot')}
function renderHoy(){const w=$('#weather');if(w)w.innerHTML=wx&&!wx.err?`<div class="wx"><span class="wxi">${wxIcon(wx)}</span><span class="wxt">${wx.max}°<small> / ${wx.min}°</small></span><span class="small">${esc(wx.c)}${wx.rain?' · '+t('wx_rain'):''} · <a href="#" class="lnk" data-wxcity="1">${t('wx_change')}</a></span></div>`:`<span class="small">${esc(city().n)} · <a href="#" class="lnk" data-wxcity="1">${t('wx_change')}</a></span>`;
  const el=$('#hoyLook');if(!el)return;const pz=wxLook();
  const worn=(diary[today()]||{}).items||[],wornN=worn.map(id=>closet.find(i=>i.id===id)).filter(Boolean);
  el.innerHTML=(wornN.length?`<div class="wornbar"><span>${t('worn_today')} <b>${wornN.map(i=>esc(i.nombre)).join(', ')}</b></span><button type="button" class="lnkbtn small" data-unwear="1">${t('unwear')}</button></div>`:'')+`<span class="kick">${t('hoy_k')}</span><h2 class="hoyq">${t('hoy_q')}</h2>`+(pz?`<p class="small">${esc(toneP(1))}${esc(wxText())}</p><div class="sgrid">${pz.map(i=>`<div class="sitem" data-sph="${esc(i.id)}"><span class="dot" style="background:${COLHEX[i.color]||'#a39181'}"></span>${esc(i.nombre)}</div>`).join('')}</div><button type="button" class="ol sm" data-hoyother="1">${t('surp_again')}</button> <button type="button" class="sm" data-surpwear="${pz.map(i=>i.id).join(',')}">${t('surp_wear')}</button>`:`<p class="small">${t('hoy_empty')}</p><a class="btn sm" href="#armario">${t('hoy_add')}</a>`);
  (pz||[]).forEach(async i=>{const u=i.foto?await photoUrl('p_'+i.id):i.imgUrl;const c=el.querySelector(`[data-sph="${i.id}"]`);if(u&&c)c.insertAdjacentHTML('afterbegin',`<img src="${esc(u)}" alt="" referrerpolicy="no-referrer">`)})}
/* ================= MI DIARIO: galería tipo lookbook ================= */
async function renderDiario(){const st=$('#diarioStats'),g=$('#gallery');if(!g)return;const D=await storyData('mes');
  st.innerHTML=`<div class="dstats"><div><b>${D.days.length}</b><span>${t('st_looks')}</span></div><div><b><i class="dot" style="background:${D.colHex}"></i>${esc(D.colName)}</b><span>${t('st_color')}</span></div><div><b>${esc(D.mvp?D.mvp.nombre:'—')}</b><span>${t('st_mvp')}</span></div></div>`;
  const days=Object.keys(diary).filter(d=>diary[d].foto).sort().reverse();
  g.innerHTML=days.length?days.map(d=>`<button type="button" class="gitem" data-gday="${d}"><span class="gdate">${+d.slice(8)} ${t('months')[+d.slice(5,7)-1].slice(0,3)}</span></button>`).join(''):`<p class="small">${t('dg_empty')}</p>`;
  for(const d of days){const u=await photoUrl('d_'+d);const b=g.querySelector(`[data-gday="${d}"]`);if(u&&b)b.insertAdjacentHTML('afterbegin',`<img src="${u}" alt="">`)}}
async function openDay(d){const u=await photoUrl('d_'+d),its=(diary[d].items||[]).map(id=>closet.find(i=>i.id===id)).filter(Boolean);const box=$('#quiz');
  box.innerHTML=`<div class="qcard"><p class="small">${+d.slice(8)} ${t('months')[+d.slice(5,7)-1]} ${d.slice(0,4)}</p>${u?`<img src="${u}" alt="" style="width:100%;display:block;margin:8px 0">`:''}${its.length?`<div class="pick">${its.map(i=>`<span class="pick-i" style="display:inline-flex;gap:6px;align-items:center;border:1px solid var(--line);background:#fff;padding:6px 10px;font-size:13px"><span class="dot" style="background:${COLHEX[i.color]||'#a39181'}"></span>${esc(i.nombre)}</span>`).join('')}</div>`:''}<div class="qnav"><button type="button" class="ol sm" data-closeq="1">${t('close')}</button></div></div>`;box.hidden=false}
let mtab='hoy';function setMtab(k){mtab=k;document.querySelectorAll('[data-msec]').forEach(el=>el.hidden=el.dataset.msec!==k);document.querySelectorAll('[data-mtab]').forEach(a=>a.dataset.mtab===k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mtab],[data-hoyother],[data-gday],[data-wxcity]');if(!b)return;e.preventDefault();
  if(b.dataset.mtab)setMtab(b.dataset.mtab);
  if(b.dataset.hoyother){hoyN++;renderHoy()}
  if(b.dataset.gday)openDay(b.dataset.gday);
  if(b.dataset.wxcity){const q=prompt(t('wx_ask'),city().n);if(!q)return;fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=${LANG}`).then(r=>r.json()).then(d=>{const r0=d.results&&d.results[0];if(!r0){toast(t('wx_nf'));return}ls.set('espejo_ciudad',{n:r0.name,lat:r0.latitude,lon:r0.longitude});loadWx()}).catch(()=>toast(t('wx_nf')))}});

/* ---------- tutorial de bienvenida (primera visita) ---------- */
const TUTO=[['✦','tu_1h','tu_1p'],['%','tu_2h','tu_2p'],['◐','tu_3h','tu_3p'],['☀','tu_4h','tu_4p'],['▥','tu_5h','tu_5p'],['♡','tu_6h','tu_6p']];let tutoI=0;
function renderTuto(){const box=$('#tuto'),[ic,h,p]=TUTO[tutoI],last=tutoI===TUTO.length-1;
  box.innerHTML=`<div class="qcard tcard"><div class="tdots">${TUTO.map((_,i)=>`<span class="${i===tutoI?'on':''}"></span>`).join('')}</div><div class="tico">${ic}</div><h2>${t(h)}</h2><p>${t(p)}</p><div class="qnav">${tutoI?`<button type="button" class="ol sm" data-tutoprev="1">${t('tu_prev')}</button>`:`<button type="button" class="ol sm" data-tutoskip="1">${t('q_skip')}</button>`}<button type="button" class="sm" data-tutonext="1">${last?t('tu_start'):t('q_next')}</button></div></div>`;box.hidden=false}
function endTuto(){$('#tuto').hidden=true;ls.set('espejo_tuto',1);if(!gusto.q&&!localStorage.getItem('espejo_noquiz')){qStep=0;qAns={};renderQuiz()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tutonext],[data-tutoprev],[data-tutoskip],[data-tuto]');if(!b)return;
  if(b.dataset.tuto){tutoI=0;renderTuto();return}if(b.dataset.tutoskip){endTuto();return}if(b.dataset.tutoprev){tutoI--;renderTuto();return}if(tutoI<TUTO.length-1){tutoI++;renderTuto()}else endTuto()});

/* ---------- fondos limpios en los collages: recorta el fondo de las fotos de Chollos (en el móvil, gratis) ----------
   Las fotos de las tiendas se piden a través de un proxy con permiso CORS para poder procesarlas; el recorte se guarda en la caché del navegador. */
const CUT_MEM={},cutQ=[];let cutBusy=false;
const proxied=u=>'https://images.weserv.nl/?url='+encodeURIComponent(String(u).replace(/^https?:\/\//,''))+'&w=700&h=800&fit=inside&output=png';
async function cutOne(src){if(CUT_MEM[src]!==undefined)return CUT_MEM[src];let cache=null;try{cache=await caches.open('espejo-recortes-v3')}catch(e){}
  try{if(cache){const hit=await cache.match(src);if(hit){const b=await hit.blob();return CUT_MEM[src]=b.size?URL.createObjectURL(b):''}}
    const r=await fetch(proxied(src),{mode:'cors'});if(!r.ok)throw 0;const b=await r.blob(),cut=await cutout(b,{skipWhite:true});
    if(cache)await cache.put(src,new Response(cut||new Blob([]),{headers:{'content-type':'image/png'}}));return CUT_MEM[src]=cut?URL.createObjectURL(cut):''}catch(e){return CUT_MEM[src]=''}}
function cutBoards(){document.querySelectorAll('.board .pc img:not([data-cut]),.mlook img:not([data-cut])').forEach(im=>{const src=im.getAttribute('src')||'';im.dataset.cut='1';if(!/^https:/.test(src))return;cutQ.push(im)});runCut()}
async function runCut(){if(cutBusy)return;cutBusy=true;while(cutQ.length){const im=cutQ.shift(),src=im.getAttribute('src');const u=await cutOne(src);if(u&&im.isConnected){im.src=u;im.classList.add('cutok')}}cutBusy=false}
new MutationObserver(()=>{clearTimeout(window._cbT);window._cbT=setTimeout(cutBoards,120)}).observe(document.body,{childList:true,subtree:true});

/* ---------- vistas ---------- */
const tabs=['looks','probador','espejo','armario','inspiracion','tejidos','amigas-armario','digitalizar','rebajas','favoritos','perfil'];
/* «Inicio» enseña todo (portada, rebajas para ti, buscador y looks); «Looks» solo combinar y buscar algo que te gusta */
function showTab(){const h=location.hash.slice(1);if(h==='looks-lista'){return}
  const NAV={inicio:'inicio',looks:'probador',probador:'probador',rebajas:'rebajas',espejo:'espejo',armario:'armario',inspiracion:'armario',tejidos:'tejidos','amigas-armario':'armario',digitalizar:'armario',favoritos:'favoritos',perfil:'perfil'};
  const nav=NAV[h]||'inicio',sec=h==='looks'?'probador':(!NAV[h]||h==='inicio')?'looks':h;
  tabs.forEach(x=>{$('#t-'+x).hidden=x!==sec});$('#t-looks').classList.remove('solo');
  document.querySelectorAll('nav a[data-tab]').forEach(a=>a.dataset.tab===nav?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));{const cur=document.querySelector('nav a[aria-current]'),nv=cur&&cur.parentElement;if(nv&&nv.scrollWidth>nv.clientWidth){const x=cur.offsetLeft-(nv.clientWidth-cur.offsetWidth)/2;nv.scrollTo({left:Math.max(0,x),behavior:'smooth'})}}
  document.querySelectorAll('.subnav a').forEach(a=>a.dataset.sub===sec?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(sec==='probador')setPtab(ptab);if(sec==='espejo'){setMtab(mtab);if(!wx)loadWx()}scrollTo(0,0)}
addEventListener('hashchange',()=>{showTab();if(location.hash==='#espejo')getVis().then(m=>m&&m.warm())});

/* ---------- eventos ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.lang){LANG=b.dataset.lang;ls.set('espejo_lang',LANG);applyLang();return}
  if(b.dataset.occ){occ=b.dataset.occ;seed=1;render();return}
  if(b.dataset.qo){const q=QUIZ[qStep],a=qAns[q.id]||[],v=b.dataset.qo;qAns[q.id]=a.includes(v)?a.filter(x=>x!==v):(q.multi===1?[v]:a.length<q.multi?[...a,v]:a);renderQuiz();return}
  if(b.dataset.qnext){if(qStep<QUIZ.length-1){qStep++;renderQuiz()}else{swL=buildSwipe();swI=0;if(swL.length>=4){qStep=QUIZ.length;renderQuiz()}else finishQuiz()}return}
  if(b.dataset.sw){const p=swL[swI];(qAns.sw=qAns.sw||{})[p.id]=+b.dataset.sw;swI++;renderQuiz();return}
  if(b.dataset.qskip2){finishQuiz();return}
  if(b.dataset.qskip){gusto.q=true;saveG();$('#quiz').hidden=true;return}
  if(b.dataset.qopen){qStep=0;qAns={};renderQuiz();return}
  if(b.dataset.ren){const it=closet.find(i=>i.id===b.dataset.ren);if(!it)return;const n=prompt(t('rename_q'),it.nombre);if(n&&n.trim()){it.nombre=n.trim().slice(0,60);const mb=prompt(t('brand_ph'),it.marca||'');if(mb!==null)it.marca=mb.trim().slice(0,40);saveCloset();renderCloset()}return}
  if(b.dataset.unwear){todayPick.clear();const k=today();if(diary[k]){diary[k].items=[];if(!diary[k].foto)delete diary[k];saveDiary()}renderMirror();toast(t('unwear_ok'));return}
  if(b.dataset.surp){surprise++;renderSurprise();return}
  if(b.dataset.surpwear){b.dataset.surpwear.split(',').forEach(id=>todayPick.add(id));const k=today();diary[k]={...(diary[k]||{}),items:[...todayPick]};saveDiary();renderMirror();toast(t('saved_day'));return}
  if(b.dataset.sell){sellItem(b.dataset.sell);return}
  if(b.dataset.keep){const it=closet.find(i=>i.id===b.dataset.keep);if(it){it.keep=true;saveCloset()}renderSell();return}
  if(b.dataset.story){showStory(b.dataset.story);return}
  if(b.dataset.closeq){$('#quiz').hidden=true;return}
  if(b.id==='tripGo'){renderTrip($('#tripQ').value.trim());return}
  if(b.dataset.sz){const[k,v]=b.dataset.sz.split('|');perf.tallas=perf.tallas||{};const cur=mySizes(k);perf.tallas[k]=cur.includes(v)?cur.filter(x=>x!==v):[...cur,v];ls.set('espejo_perfil',perf);fillSizes();render();return}
  if(b.dataset.ord){sOrd=b.dataset.ord;render();return}
  if(b.dataset.smode){sMode=b.dataset.smode;render();return}
  if(b.dataset.simcat){simCat=b.dataset.simcat;renderSim();return}
  if(b.dataset.sty){sty=b.dataset.sty;seed=1;render();return}
  if(b.dataset.idel){const id=b.dataset.idel;insp=insp.filter(x=>x!==id);delPhoto('i_'+id);ls.set('espejo_insp',insp);rebuildDNA().then(()=>{renderInsp();render()});return}
  if(b.dataset.cat){fCat=b.dataset.cat;render();return}
  if(b.dataset.focc){fOcc=b.dataset.focc;render();return}
  if(b.dataset.lookno){const k=b.dataset.lookno,ids=k.split('+'),pz=ids.map(id=>all.find(x=>x.id===id)).filter(Boolean),fp=[];
    for(let a=0;a<pz.length;a++)for(let c=a+1;c<pz.length;c++)fp.push([famKey(pz[a]),famKey(pz[c])].sort().join('|'));
    looksNo.push({k,ids,fp});ls.set('espejo_looksno',looksNo);looksFav=looksFav.filter(x=>x.k!==k);ls.set('espejo_looksfav',looksFav);lkCache=null;toast(t('look_no_t'));render();return}
  if(b.dataset.lookfav){const k=b.dataset.lookfav,i=looksFav.findIndex(x=>x.k===k),ids=k.split('+'),pz=ids.map(id=>all.find(x=>x.id===id)).filter(Boolean);
    if(i>=0){looksFav.splice(i,1);pz.forEach(p=>likeItem(p,-.5))}else{looksFav.unshift(snapLook({k,ids,t:b.dataset.lt,occ,sty,d:new Date().toISOString().slice(0,10)}));pz.forEach(p=>likeItem(p,.5));toast(t('look_saved'))}
    ls.set('espejo_looksfav',looksFav);render();return}
  if(b.dataset.nofav){const id=b.dataset.nofav,pp=all.find(x=>x.id===id),add=!nogusta.has(id);if(pp)dislikeItem(pp,add?1:-1);add?nogusta.add(id):nogusta.delete(id);if(add&&favs.has(id)){favs.delete(id);ls.set('espejo_favs',[...favs])}ls.set('espejo_nogusta',[...nogusta]);if(add)toast(t('nofav_t'));render();return}
  if(b.dataset.fav){const id=b.dataset.fav,pp=all.find(x=>x.id===id);if(pp){const add=!favs.has(id);likeItem(pp,add?1:-1);if(add){favPrecio[id]=Number(pp.precioEUR)||0;toast(t('liked_t'))}else delete favPrecio[id];ls.set('espejo_favprecio',favPrecio)}favs.has(id)?favs.delete(id):favs.add(id);ls.set('espejo_favs',[...favs]);render();return}
  if(b.id==='shuffle'){seed++;render();$('#looks-lista').scrollIntoView({behavior:'smooth'})}});
$('#pais').addEventListener('change',e=>{CC=e.target.value;document.dispatchEvent(new Event('espejo-cc'));ls.set('espejo_cc',CC);fillSizes();render()});
$('#oAll').addEventListener('change',e=>{oAll=e.target.checked;render()});
$('#perfForm').addEventListener('submit',e=>{e.preventDefault();const max={};CATK.forEach(k=>{const v=Number($('#m_'+k).value);if(v>0)max[k]=v});
  perf={tallas:perf.tallas||{},max};ls.set('espejo_perfil',perf);$('#perfSt').textContent=t('saved_ok');fillSizes();render()});

showTab();applyLang();
fetch('data/catalog.json',{cache:'no-cache'}).then(r=>r.json()).then(d=>{all=Array.isArray(d.prendas)?d.prendas.map(fixCat):[];all.forEach(p=>{if(p.precios){p._eur=p.precioEUR;Object.defineProperty(p,'precioEUR',{get(){const lp=localPrice(p);return lp&&lp.eur?lp.eur:p._eur},configurable:true})}});updated=d.actualizado||'';
  /* la primera visita no marca nada como nuevo; desde entonces, lo que no habías visto sale como «Nueva» */
  const today0=new Date().toISOString().slice(0,10);if(!vistos){vistos={_primera:today0};all.forEach(p=>vistos[p.id]=today0)}all.forEach(p=>{if(!vistos[p.id])vistos[p.id]=today0});ls.set('espejo_vistos',vistos);
  render();keepLookPieces().then(()=>{lkCache=null;render()});const nd=all.filter(drop).length;if(nd)setTimeout(()=>toast(t('drop_toast',nd)),900)}).catch(()=>{$('#oList').innerHTML=`<p class="empty">${t('empty_sale')}</p>`});
})();

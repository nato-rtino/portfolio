/* Cierre de cada obra: siguiente trabajo + barra inferior en el celular (zona del pulgar) + portada con la imagen de la obra.
   Se carga en todas las páginas de obra; no hace nada en el inicio ni en Trabajos. */
(() => {
  const APAGADAS = ['epic-butter.html'];   // proyectos apagados (no se borran): para prenderlos, sacar el nombre de esta lista
  const TODAS = [["Adopción y otros puntos de vista", "escena-feliz.html", "img/banner-adopcion.jpg", "editorial"], ["Tesis: Bioferia", "historias-pares.html", "img/bio/p-01.jpg", "campaña"], ["Epic Butter · Díptico", "epic-butter-diptico.html", "img/eb/dip-tapa.jpg", "editorial"], ["Sharenting", "sharenting.html", "img/sh/banner.jpg", "campaña"], ["El santo archivo", "fanzine-santo-archivo.html", "img/fanzine/p1.jpg", "editorial"], ["Foco", "foco.html", "img/foco/banner.jpg", "identidad"], ["Munsi · The dog store", "munsi-the-dog-store.html", "img/munsi/banner.webp", "identidad"], ["Revista Riot", "revista-riot.html", "img/riot/p3-p4.jpg", "editorial"], ["Señalética: Bodleian × Babel", "senaletica-bodleian.html", "img/bab/banner.jpg?v=2", "identidad"], ["El lobo estepario", "lobo-estepario.html", "img/lobo-cubierta.jpg", "editorial"], ["Roof n' Kit", "roof-n-co.html", "img/roof/banner.webp?v=2", "packaging"], ["Peluchicidio", "fotolibro-peluchicidio.html", "img/fotolibro/banner.jpg", "editorial"], ["Revista GM II", "revista-gm2.html", "img/gm2/banner.jpg", "editorial"], ["The Egg Lab", "egg-lab.html", "img/egg/banner.jpg", "editorial"], ["Infografía de Minamata", "infografia-minamata.html", "img/mina/banner.jpg", "editorial"], ["Dog Up!", "packaging-dog-up.html", "img/pack/tapa.jpg", "packaging"], ["Arde el bosque", "fotomontaje-bosque.html", "img/fm/chica-llamas.jpg", "fotomontaje"], ["Pekín", "fotomontaje-pekin.html", "img/fm/banner-pekin.webp", "fotomontaje"], ["Good Hair Day Pasta", "fotomontaje-pastas.html", "img/fm/banner-pastas.webp", "fotomontaje"], ["Gigantes al agua", "fotomontaje-perros.html", "img/fm/perros-gigantes.jpg", "fotomontaje"], ["Tapa de CD: Countdown to Extinction", "tapa-cd-megadeth.html", "img/cd/banner.jpg", "fotomontaje"], ["Pósters: De frente al mar", "tipografia-de-frente-al-mar.html", "img/tipo/banner.jpg", "tipografía"], ["Serie tipo gráfica: Sumner Stone", "cartas-sumner-stone.html", "img/sumner/banner.jpg", "tipografía"], ["Adolescencia", "adolescencia-afiches.html", "img/adol/banner.jpg", "campaña"], ["Fernet Branca", "fernet-branca.html", "img/fer/banner.webp", "campaña"], ["Tríptico de sistema de impresión", "triptico-grafik-co.html", "img/triptico/banner.jpg", "editorial"]];
  const OBRAS = TODAS.filter(o => !APAGADAS.includes(o[1]));
  const pag = location.pathname.split('/').pop() || 'index.html';
  const k = OBRAS.findIndex(o => o[1] === pag);
  if (k < 0) return;
  const esta = OBRAS[k], sig = OBRAS[(k + 1) % OBRAS.length], ant = OBRAS[(k - 1 + OBRAS.length) % OBRAS.length];
  const css = `
  .sig-obra { display:flex; justify-content:space-between; gap:20px; margin:clamp(34px,7vmin,70px) var(--pad,4vw) 0; padding:16px 0 0; border-top:1px solid rgba(244,239,230,.22); color:#f4efe6; }
  .sig-obra a { display:block; min-width:0; max-width:48%; text-decoration:none; color:inherit; opacity:.72; transition:opacity .2s; }
  .sig-obra a:hover, .sig-obra a:focus-visible { opacity:1; }
  .sig-obra a:last-child { text-align:right; margin-left:auto; }
  .sig-obra small { display:block; font:400 11px/1 "ArchivoBtn","Helvetica Neue",Arial,sans-serif; text-transform:uppercase; letter-spacing:.14em; opacity:.8; margin-bottom:.6em; }
  .sig-obra b { display:block; font:600 clamp(13px,1.2vw,16px)/1.2 "ArchivoBtn","Helvetica Neue",Arial,sans-serif; text-transform:uppercase; letter-spacing:.04em; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .dock { display:none; }
  .barra.barra { padding-top:max(3vmin,16px); padding-bottom:max(3vmin,18px); position:relative; z-index:2; }
  .hero-obra { position:absolute; inset:0; z-index:-1; pointer-events:none; overflow:hidden; }
  .hero-obra::before { content:""; position:absolute; inset:-6% 0 0; background:var(--hero) center/cover; opacity:.36; transform:scale(1.04); }
  .hero-obra::after { content:""; position:absolute; inset:0; background:linear-gradient(rgba(46,42,38,.1), rgba(46,42,38,.6) 50%, #2e2a26 92%); }

  .cabeza.con-hero { position:relative; isolation:isolate; min-height:52vh; display:flex; flex-direction:column; justify-content:flex-end; padding-top:16vh; }
  @media (max-width:700px) {
    body { padding-bottom:84px; }
    .dock { display:flex; position:fixed; z-index:40; left:10px; right:10px; bottom:calc(10px + env(safe-area-inset-bottom)); height:58px; align-items:center; gap:10px; padding:7px; border-radius:999px; background:rgba(46,42,38,.88); -webkit-backdrop-filter:blur(14px); backdrop-filter:blur(14px); border:1px solid rgba(244,239,230,.22); box-shadow:0 10px 30px rgba(0,0,0,.4); color:#f4efe6; }
    .dock a { flex:none; width:44px; height:44px; border-radius:50%; background:#f4efe6; color:#2e2a26; display:grid; place-items:center; text-decoration:none; font:700 20px/1 "ArchivoBtn","Helvetica Neue",Arial,sans-serif; box-shadow:none; -webkit-tap-highlight-color:transparent; }
    .dock a:active { translate:0 2px; box-shadow:none; }
    .dock .mid { flex:1 1 0; min-width:0; width:0 !important; text-decoration:none; color:inherit; display:block; width:auto; height:auto; background:none; box-shadow:none; text-align:center; font:600 12px/1.15 "ArchivoBtn","Helvetica Neue",Arial,sans-serif; letter-spacing:.1em; text-transform:uppercase; }
    .dock .mid span { display:block; width:100%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .dock .mid em { display:block !important; position:relative; width:calc(100% - 12px) !important; height:3px !important; margin:7px 6px 0; border-radius:2px; background:rgba(244,239,230,.22); overflow:hidden; font-style:normal; }
    .dock .mid em::after { content:""; position:absolute; inset:0; background:#f4efe6; transform-origin:left; transform:scaleX(var(--p,0)); }
    .cabeza.con-hero { min-height:58svh; padding-top:22vh; }
  }
  @supports (animation-timeline: view()) { @media (max-width:700px) { .hero-obra::before { animation:heroz linear both; animation-timeline:view(); animation-range:exit 0% exit 100%; } @keyframes heroz { to { transform:scale(1.2) translateY(8%); opacity:.2; } } } }

  /* rayitas de progreso (referencia: indicador de pasos) */
  .dock .mid em { display:flex !important; gap:4px; background:none !important; height:3px !important; overflow:visible !important; }
  .dock .mid em::after { display:none !important; }
  .dock .mid em i { flex:1; height:3px; background:rgba(244,239,230,.25); transition:flex-grow .35s, background .3s; } .dock .mid em i.on { background:#f4efe6; } .dock .mid em i.ahora { flex-grow:2.6; }
  /* hoja que se pliega al entrar */
  @media (min-width:768px) { .intro { min-height:max(100svh, calc(clamp(70px,13vh,140px) + var(--n,2) * .8 * var(--fsd,12vw) + 330px + 7vh)) !important; } .intro .et { max-width:min(30em, 43vw) !important; } }
  @media (min-width:768px) and (max-width:1100px) and (orientation:portrait) { .intro { min-height:max(62svh, calc(clamp(70px,13vh,140px) + var(--n,2) * .8 * var(--fsd,12vw) + 330px + 7vh)) !important; } }
  .hoja-ent { position:fixed; inset:0; z-index:9999; pointer-events:none; perspective:1800px; overflow:hidden; }
  .hoja-ent .h { position:absolute; inset:0; background:#f4efe6; color:#2e2a26; transform-origin:0 50%; display:flex; flex-direction:column; justify-content:flex-end; padding:9vh 6vw; animation:hojaAbre 1.05s cubic-bezier(.65,0,.25,1) .2s both; box-shadow:12px 0 40px rgba(0,0,0,.35); }
  .hoja-ent .h small { font:600 12px/1 "ArchivoBtn","Helvetica Neue",sans-serif; letter-spacing:.16em; text-transform:uppercase; opacity:.7; }
  .hoja-ent .h b { margin-top:.5em; font:600 clamp(34px,9vw,110px)/.95 "ArchivoBtn","Helvetica Neue",sans-serif; text-transform:uppercase; text-wrap:balance; max-width:14em; }
  .hoja-ent .h::after { content:""; position:absolute; inset:0; background:linear-gradient(90deg,rgba(0,0,0,.18),rgba(0,0,0,0) 30%,rgba(0,0,0,.12) 100%); }
  .hoja-ent .sombra { position:absolute; inset:0; background:linear-gradient(90deg,rgba(0,0,0,.35),rgba(0,0,0,0) 40%); opacity:0; animation:hojaSombra 1.05s ease .2s both; }
  @keyframes hojaAbre { 0% { transform:rotateY(0); } 100% { transform:rotateY(-112deg); } }
  @keyframes hojaSombra { 0% { opacity:0; } 35% { opacity:1; } 100% { opacity:0; } }
  @media (prefers-reduced-motion:reduce) { .hoja-ent { display:none; } }
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const alIniciar = () => {

    // hoja que se pliega al entrar (no al volver atrás ni con reducción de movimiento)
    const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (false && !matchMedia('(prefers-reduced-motion: reduce)').matches && !(nav && nav.type === 'back_forward') && !location.hash) {   // efecto de hoja al entrar: desactivado a pedido de Nato
      const h = document.createElement('div'); h.className = 'hoja-ent'; h.setAttribute('aria-hidden', 'true');
      h.innerHTML = `<div class="h"><small>${esta[3]} · ${String(k + 1).padStart(2, '0')} / ${String(OBRAS.length).padStart(2, '0')}</small><b>${esta[0]}</b></div><div class="sombra"></div>`;
      document.body.appendChild(h); h.querySelector('.h').addEventListener('animationend', () => h.remove()); setTimeout(() => h.remove(), 2600);
    }
    // portada con la imagen de la obra (celular)
    const cab = document.querySelector('.cabeza');
    if (cab && !cab.querySelector('.hero-obra')) { cab.classList.add('con-hero'); const h = document.createElement('div'); h.className = 'hero-obra'; h.style.setProperty('--hero', `url("${esta[2]}")`); h.setAttribute('aria-hidden', 'true'); cab.prepend(h); }
    // siguiente trabajo
    const cierre = document.querySelector('.cierre');
    const a = document.createElement('nav'); a.className = 'sig-obra'; a.setAttribute('aria-label', 'Trabajo anterior y siguiente'); a.innerHTML = `<a href="${ant[1]}" rel="prev"><small>← Anterior</small><b>${ant[0]}</b></a><a href="${sig[1]}" rel="next"><small>Siguiente →</small><b>${sig[0]}</b></a>`;
    if (cierre) cierre.parentNode.insertBefore(a, cierre); else document.body.appendChild(a);
    // barra inferior
    const d = document.createElement('nav'); d.className = 'dock'; d.setAttribute('aria-label', 'Moverse entre trabajos');
    d.innerHTML = `<a href="${ant[1]}" aria-label="Trabajo anterior: ${ant[0]}" title="${ant[0]}">←</a><a class="mid" href="trabajos.html#${esta[3] === 'campaña' ? 'campa%C3%B1a' : esta[3] === 'tipografía' ? 'tipograf%C3%ADa' : esta[3]}" aria-label="Volver a trabajos"><span>${esta[0]}</span><em>${Array.from({ length:7 }, () => '<i></i>').join('')}</em></a><a href="${sig[1]}" aria-label="Siguiente trabajo: ${sig[0]}" title="${sig[0]}">→</a>`;
    document.body.appendChild(d);
    const rayas = [...d.querySelectorAll('.mid em i')];
    const prog = () => { const m = document.documentElement.scrollHeight - innerHeight, p = m > 0 ? Math.min(1, scrollY / m) : 0, a = Math.min(rayas.length - 1, Math.floor(p * rayas.length)); d.style.setProperty('--p', p.toFixed(3));
      rayas.forEach((r, i) => { r.classList.toggle('on', i <= a); r.classList.toggle('ahora', i === a); }); };
    addEventListener('scroll', prog, { passive:true }); addEventListener('resize', prog); prog();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', alIniciar); else alIniciar();
})();

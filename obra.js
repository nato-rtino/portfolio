/* Cierre de cada obra: siguiente trabajo + barra inferior en el celular (zona del pulgar) + portada con la imagen de la obra.
   Se carga en todas las páginas de obra; no hace nada en el inicio ni en Trabajos. */
(() => {
  const OBRAS = [["Adopción y otros puntos de vista","escena-feliz.html","img/banner-adopcion.jpg","editorial"],["Tesis: Bioferia","historias-pares.html","img/bio/p-01.jpg","campaña"],["Epic Butter · Violife","epic-butter.html","img/eb/banner.jpg","packaging"],["Sharenting","sharenting.html","img/sh/banner.jpg","campaña"],["El santo archivo","fanzine-santo-archivo.html","img/fanzine/p1.jpg","editorial"],["Fanzine Foco","fanzine-foco.html","img/foco/banner.jpg","editorial"],["Revista Riot","revista-riot.html","img/riot/p3-p4.jpg","editorial"],["Señalética: Bodleian × Babel","senaletica-bodleian.html","img/bab/banner.jpg","identidad"],["El lobo estepario","lobo-estepario.html","img/lobo-cubierta.jpg","editorial"],["Peluchicidio","fotolibro-peluchicidio.html","img/fotolibro/banner.jpg","editorial"],["Revista GM II","revista-gm2.html","img/gm2/banner.jpg","editorial"],["The Egg Lab","egg-lab.html","img/egg/banner.jpg","editorial"],["Infografía de Minamata","infografia-minamata.html","img/mina/banner.jpg","editorial"],["Dog Up!","packaging-dog-up.html","img/pack/tapa.jpg","packaging"],["Arde el bosque","fotomontaje-bosque.html","img/fm/chica-llamas.jpg","fotomontaje"],["Gigantes al agua","fotomontaje-perros.html","img/fm/perros-gigantes.jpg","fotomontaje"],["Tapa de CD: Countdown to Extinction","tapa-cd-megadeth.html","img/cd/banner.jpg","fotomontaje"],["Pósters: De frente al mar","tipografia-de-frente-al-mar.html","img/tipo/banner.jpg","tipografía"],["Serie tipo gráfica: Sumner Stone","cartas-sumner-stone.html","img/sumner/banner.jpg","tipografía"],["Adolescencia","adolescencia-afiches.html","img/adol/banner.jpg","campaña"],["Tríptico de sistema de impresión","triptico-grafik-co.html","img/triptico/banner.jpg","editorial"]];
  const pag = location.pathname.split('/').pop() || 'index.html';
  const k = OBRAS.findIndex(o => o[1] === pag);
  if (k < 0) return;
  const esta = OBRAS[k], sig = OBRAS[(k + 1) % OBRAS.length], ant = OBRAS[(k - 1 + OBRAS.length) % OBRAS.length];
  const css = `
  .sig-obra { display:block; position:relative; margin:0 auto; max-width:1100px; text-decoration:none; color:#fbe6d4; padding:8vmin 4vw 2vmin; }
  .sig-obra small { display:block; font:400 12px/1 "ArchivoBtn","Helvetica Neue",Arial,sans-serif; text-transform:uppercase; letter-spacing:.14em; opacity:.7; margin-bottom:1.4vh; }
  .sig-obra .caja { position:relative; display:block; aspect-ratio:5/2; border-radius:8px; overflow:hidden; background:#38332e; }
  .sig-obra .caja img { width:100%; height:100%; object-fit:cover; display:block; transition:transform .6s cubic-bezier(.2,.7,.2,1); }
  .sig-obra:hover .caja img, .sig-obra:focus-visible .caja img { transform:scale(1.05); }
  .sig-obra .caja::after { content:""; position:absolute; inset:0; background:linear-gradient(transparent 35%, rgba(20,18,16,.78)); }
  .sig-obra b { position:absolute; left:16px; right:70px; bottom:14px; z-index:1; font:600 clamp(24px,5.4vw,46px)/1 "ArchivoBtn","Helvetica Neue",Arial,sans-serif; text-transform:uppercase; text-wrap:balance; }
  .sig-obra i { position:absolute; right:14px; bottom:12px; z-index:1; width:46px; height:46px; border-radius:50%; background:#fbe6d4; color:#2e2a26; display:grid; place-items:center; font:700 22px/1 "ArchivoBtn","Helvetica Neue",Arial,sans-serif; font-style:normal; box-shadow:0 4px 0 #b89b84; }
  .sig-obra:active i { translate:0 3px; box-shadow:0 1px 0 #b89b84; }
  .dock { display:none; }
  @media (max-width:700px) {
    body { padding-bottom:84px; }
    .dock { display:flex; position:fixed; z-index:40; left:10px; right:10px; bottom:calc(10px + env(safe-area-inset-bottom)); height:58px; align-items:center; gap:10px; padding:7px; border-radius:999px; background:rgba(46,42,38,.88); -webkit-backdrop-filter:blur(14px); backdrop-filter:blur(14px); border:1px solid rgba(251,230,212,.22); box-shadow:0 10px 30px rgba(0,0,0,.4); color:#fbe6d4; }
    .dock a { flex:none; width:44px; height:44px; border-radius:50%; background:#fbe6d4; color:#2e2a26; display:grid; place-items:center; text-decoration:none; font:700 20px/1 "ArchivoBtn","Helvetica Neue",Arial,sans-serif; box-shadow:0 3px 0 #b89b84; -webkit-tap-highlight-color:transparent; }
    .dock a:active { translate:0 2px; box-shadow:0 1px 0 #b89b84; }
    .dock .mid { flex:1 1 0; min-width:0; width:0 !important; text-decoration:none; color:inherit; display:block; width:auto; height:auto; background:none; box-shadow:none; text-align:center; font:600 12px/1.15 "ArchivoBtn","Helvetica Neue",Arial,sans-serif; letter-spacing:.1em; text-transform:uppercase; }
    .dock .mid span { display:block; width:100%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .dock .mid em { display:block !important; position:relative; width:calc(100% - 12px) !important; height:3px !important; margin:7px 6px 0; border-radius:2px; background:rgba(251,230,212,.22); overflow:hidden; font-style:normal; }
    .dock .mid em::after { content:""; position:absolute; inset:0; background:#fbe6d4; transform-origin:left; transform:scaleX(var(--p,0)); }
    .hero-obra { position:absolute; inset:0; z-index:-1; pointer-events:none; overflow:hidden; }
    .hero-obra::before { content:""; position:absolute; inset:-6% 0 0; background:var(--hero) center/cover; opacity:.36; transform:scale(1.04); }
    .hero-obra::after { content:""; position:absolute; inset:0; background:linear-gradient(rgba(46,42,38,.1), rgba(46,42,38,.6) 50%, #2e2a26 92%); }
    .cabeza.con-hero { position:relative; isolation:isolate; min-height:58svh; display:flex; flex-direction:column; justify-content:flex-end; padding-top:22vh; }
  }
  @supports (animation-timeline: view()) { @media (max-width:700px) { .hero-obra::before { animation:heroz linear both; animation-timeline:view(); animation-range:exit 0% exit 100%; } @keyframes heroz { to { transform:scale(1.2) translateY(8%); opacity:.2; } } } }

  /* siguiente trabajo: mazo de cards apiladas (referencia: cards con bordes asomando) */
  .sig-obra .mazo { position:relative; display:block; padding-top:26px; }
  .sig-obra .atras { position:absolute; left:0; right:0; top:0; bottom:0; border-radius:26px; background-size:cover; background-position:center; border:2px solid #fbe6d4; transition:transform .5s cubic-bezier(.2,.7,.2,1); }
  .sig-obra .atras.a2 { transform:translateY(-26px) scale(.86); background-color:#24357f; }
  .sig-obra .atras.a1 { transform:translateY(-13px) scale(.93); background-color:#fbe6d4; }
  .sig-obra:hover .atras.a1, .sig-obra:focus-visible .atras.a1 { transform:translateY(-19px) scale(.93); } .sig-obra:hover .atras.a2, .sig-obra:focus-visible .atras.a2 { transform:translateY(-36px) scale(.86); }
  .sig-obra .caja { border-radius:26px; border:2px solid #fbe6d4; box-shadow:0 14px 26px rgba(0,0,0,.5); }
  .sig-obra .cuenta { display:flex; gap:12px; align-items:center; margin-bottom:1.6vh; } .sig-obra .cuenta small { margin:0; }
  .sig-obra .rayas { display:flex; gap:5px; flex:1; max-width:220px; } .sig-obra .rayas i { position:static; width:auto; height:3px; flex:1; border-radius:0; background:rgba(251,230,212,.25); box-shadow:none; display:block; } .sig-obra .rayas i.on { background:#fbe6d4; }
  /* rayitas de progreso (referencia: indicador de pasos) */
  .dock .mid em { display:flex !important; gap:4px; background:none !important; height:3px !important; overflow:visible !important; }
  .dock .mid em::after { display:none !important; }
  .dock .mid em i { flex:1; height:3px; background:rgba(251,230,212,.25); transition:flex-grow .35s, background .3s; } .dock .mid em i.on { background:#fbe6d4; } .dock .mid em i.ahora { flex-grow:2.6; }
  /* hoja que se pliega al entrar */
  .hoja-ent { position:fixed; inset:0; z-index:9999; pointer-events:none; perspective:1800px; overflow:hidden; }
  .hoja-ent .h { position:absolute; inset:0; background:#fbe6d4; color:#2e2a26; transform-origin:0 50%; display:flex; flex-direction:column; justify-content:flex-end; padding:9vh 6vw; animation:hojaAbre 1.05s cubic-bezier(.65,0,.25,1) .2s both; box-shadow:12px 0 40px rgba(0,0,0,.35); }
  .hoja-ent .h small { font:600 12px/1 "ArchivoBtn","Helvetica Neue",sans-serif; letter-spacing:.16em; text-transform:uppercase; opacity:.7; }
  .hoja-ent .h b { margin-top:.5em; font:600 clamp(34px,9vw,110px)/.95 "ArchivoBtn","Helvetica Neue",sans-serif; text-transform:uppercase; text-wrap:balance; max-width:14em; }
  .hoja-ent .h::after { content:""; position:absolute; inset:0; background:linear-gradient(90deg,rgba(0,0,0,.18),rgba(0,0,0,0) 30%,rgba(0,0,0,.12) 100%); }
  .hoja-ent .sombra { position:absolute; inset:0; background:linear-gradient(90deg,rgba(0,0,0,.35),rgba(0,0,0,0) 40%); opacity:0; animation:hojaSombra 1.05s ease .2s both; }
  @keyframes hojaAbre { 0% { transform:rotateY(0); } 100% { transform:rotateY(-112deg); } }
  @keyframes hojaSombra { 0% { opacity:0; } 35% { opacity:1; } 100% { opacity:0; } }
  @media (prefers-reduced-motion:reduce) { .hoja-ent { display:none; } .sig-obra .atras { transition:none; } }
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const alIniciar = () => {

    // hoja que se pliega al entrar (no al volver atrás ni con reducción de movimiento)
    const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !(nav && nav.type === 'back_forward') && !location.hash) {
      const h = document.createElement('div'); h.className = 'hoja-ent'; h.setAttribute('aria-hidden', 'true');
      h.innerHTML = `<div class="h"><small>${esta[3]} · ${String(k + 1).padStart(2, '0')} / ${String(OBRAS.length).padStart(2, '0')}</small><b>${esta[0]}</b></div><div class="sombra"></div>`;
      document.body.appendChild(h); h.querySelector('.h').addEventListener('animationend', () => h.remove()); setTimeout(() => h.remove(), 2600);
    }
    // portada con la imagen de la obra (celular)
    const cab = document.querySelector('.cabeza');
    if (cab && !cab.querySelector('.hero-obra')) { cab.classList.add('con-hero'); const h = document.createElement('div'); h.className = 'hero-obra'; h.style.setProperty('--hero', `url("${esta[2]}")`); h.setAttribute('aria-hidden', 'true'); cab.prepend(h); }
    // siguiente trabajo
    const cierre = document.querySelector('.cierre');
    const s2 = OBRAS[(k + 2) % OBRAS.length], s3 = OBRAS[(k + 3) % OBRAS.length];
    const a = document.createElement('a'); a.className = 'sig-obra'; a.href = sig[1]; a.innerHTML = `<span class="cuenta"><small>Siguiente trabajo · ${String((k + 1) % OBRAS.length + 1).padStart(2, '0')} / ${String(OBRAS.length).padStart(2, '0')}</small><span class="rayas" aria-hidden="true">${Array.from({ length:7 }, (_, j) => `<i${j <= Math.round(((k + 1) % OBRAS.length) / (OBRAS.length - 1) * 6) ? ' class="on"' : ''}></i>`).join('')}</span></span><span class="mazo"><span class="atras a2" style="background-image:url(${s3[2]})"></span><span class="atras a1" style="background-image:url(${s2[2]})"></span><span class="caja"><img src="${sig[2]}" alt="" loading="lazy"><b>${sig[0]}</b><i aria-hidden="true">→</i></span></span>`;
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

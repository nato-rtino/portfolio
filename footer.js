// Footer de contacto: volante con papelitos para arrancar. Los datos se cambian acá, en un solo lugar.
(() => {
  if (document.getElementById('pn-host')) return;
  const DATOS = [
    { t:'mail', q:'Mail',     v:'nmortino@gmail.com',          h:'mailto:nmortino@gmail.com' },
    { t:'wa',   q:'WhatsApp', v:'+34 665 575134',               h:'https://wa.me/34665575134' },
    { t:'ig',   q:'Instagram', v:'@nato.ortino',                h:'https://www.instagram.com/nato.ortino/' },
    { t:'in',   q:'LinkedIn', v:'linkedin.com/in/natalia-maria-ortino-biscione-0a6221170',  h:'https://www.linkedin.com/in/natalia-maria-ortino-biscione-0a6221170' }
  ];
  const base = (document.currentScript && document.currentScript.src) ? new URL('.', document.currentScript.src).href : '';
  const css = `
  .pn { --grano:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .32  0 0 0 0 .24  0 0 0 0 .17  0 0 0 .18 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");           --mancha:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><filter id='m'><feTurbulence type='fractalNoise' baseFrequency='.008 .012' numOctaves='3' seed='5' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .36  0 0 0 0 .25  0 0 0 .10 0'/></filter><rect width='100%' height='100%' filter='url(%23m)'/></svg>");           --luz:linear-gradient(102deg, rgba(255,255,255,.42) 0%, rgba(255,255,255,0) 26%, rgba(0,0,0,0) 62%, rgba(60,30,10,.10) 100%); position:relative; padding:clamp(46px,8vmin,90px) 4vw clamp(20px,3vmin,32px); overflow:hidden; border-top:1px solid rgba(251,230,212,.4); background:#2e2a26; color:#fbe6d4; font:16px/1.4 "ArchivoBtn","Helvetica Neue",Arial,sans-serif; }
  .pn * { box-sizing:border-box; }
  .pn .vol { position:relative; width:min(92vw,860px); margin:0 auto; rotate:-1deg; filter:drop-shadow(0 14px 16px rgba(0,0,0,.5)) drop-shadow(0 2px 2px rgba(0,0,0,.35)); }
  .pn .hoja { position:relative; background-color:#fbe6d4; background-image:var(--luz), var(--grano), var(--mancha); color:#2e2a26; padding:clamp(22px,3.4vw,40px) clamp(20px,4vw,52px) clamp(20px,3vw,34px); }
  .pn .hoja::before { content:""; position:absolute; inset:0; background:url("${base}img/papel/arrugado.jpg") 40% 30%/190% auto; filter:brightness(.6) contrast(4) brightness(1.55); mix-blend-mode:multiply; opacity:.55; pointer-events:none; }
  .pn .hoja > * { position:relative; }
  .pn .cinta { position:absolute; width:clamp(70px,10vw,120px); z-index:3; pointer-events:none; }
  .pn .cinta.a { left:-3%; top:-6%; rotate:-32deg; } .pn .cinta.b { right:-3%; top:-6%; rotate:28deg; }
  .pn .sobre { font:600 11px/1 "ArchivoBtn",sans-serif; letter-spacing:.14em; text-transform:uppercase; color:#ff2a3d; margin:0 0 .9em; }
  .pn .hola { margin:0; white-space:nowrap; font:600 clamp(40px,8vw,112px)/.86 "ArchivoBtn",sans-serif; font-stretch:75%; text-transform:uppercase; letter-spacing:-.01em; color:#2e2a26; text-align:left; }
  .pn .hola em { font-style:normal; display:inline-block; rotate:-4deg; translate:0 -.05em; }
  .pn .fila2 { display:grid; grid-template-columns:1fr; gap:10px 32px; margin-top:clamp(12px,2vw,22px); }
  @media (min-width:800px) { .pn .fila2 { grid-template-columns:minmax(0,1.3fr) minmax(0,1fr); align-items:end; } }
  .pn .txt { margin:0; font:400 clamp(15px,1.2vw,17px)/1.45 "PnBarlow","Barlow",sans-serif; max-width:28em; text-align:left; } .pn .txt b { font-weight:700; }
  .pn .nota { margin:0; font:400 clamp(19px,1.8vw,25px)/1.05 "PnHyper","Hypercrack",cursive; text-transform:uppercase; color:#ff2a3d; rotate:-2deg; display:flex; align-items:center; gap:10px; }
  .pn .nota svg { width:clamp(28px,3vw,42px); flex:none; } .pn .nota svg path { fill:none; stroke:#ff2a3d; stroke-width:3; stroke-linecap:round; stroke-linejoin:round; }
  .pn .paps { display:flex; gap:3px; margin:0 clamp(14px,5vw,60px); position:relative; z-index:1; }
  .pn .cel { position:relative; flex:1; height:clamp(96px,11vw,128px); }
  .pn .cel .hueco { position:absolute; left:2%; right:2%; top:-1px; height:9px; background:linear-gradient(#e9cdb6,#fbe6d4 70%); clip-path:polygon(0 0,100% 0,100% 35%,95.8% 95%,91.7% 60%,87.5% 100%,83.3% 80%,79.2% 95%,75% 55%,70.8% 35%,66.7% 80%,62.5% 55%,58.3% 80%,54.2% 35%,50% 95%,45.8% 55%,41.7% 80%,37.5% 95%,33.3% 100%,29.2% 80%,25% 100%,20.8% 35%,16.7% 55%,12.5% 80%,8.3% 80%,4.2% 80%,0 95%); opacity:0; transition:opacity .3s; }
  .pn .cel.ida .hueco { opacity:1; }
  .pn .pap { position:absolute; inset:0; width:100%; background-color:#fbe6d4; background-image:var(--luz), var(--grano), var(--mancha); color:#2e2a26; border:0; border-left:1px dashed rgba(46,42,38,.55); border-right:1px dashed rgba(46,42,38,.55); cursor:pointer; transform-origin:50% 0; transition:transform .25s cubic-bezier(.3,1.5,.5,1), opacity .5s .35s; font:inherit; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:.8em; padding:0 3px; rotate:var(--r,0deg); }
  .pn .cel:nth-child(4n+1) .pap { --r:.35deg; } .pn .cel:nth-child(4n+2) .pap { --r:-.3deg; } .pn .cel:nth-child(4n+3) .pap { --r:.15deg; } .pn .cel:nth-child(4n) .pap { --r:-.45deg; }
  .pn .pap::after { content:""; position:absolute; inset:0; pointer-events:none; background:url("${base}img/papel/arrugado.jpg") var(--px,0%) var(--py,0%)/600% auto; filter:brightness(.6) contrast(4) brightness(1.55); mix-blend-mode:multiply; opacity:.28; }
  .pn .cel:nth-child(2n) .pap { --px:30%; --py:60%; } .pn .cel:nth-child(3n) .pap { --px:70%; --py:20%; }
  .pn .pap { transition:transform .25s cubic-bezier(.3,1.5,.5,1), opacity .5s .35s, filter .25s; }
  .pn .pap:not(.pronto):hover, .pn .pap:not(.pronto):focus-visible { filter:brightness(1.06); }
  .pn .pap:not(.pronto):hover::after, .pn .pap:not(.pronto):focus-visible::after { opacity:.1; }
  .pn .pap::after { transition:opacity .25s; }
  .pn .pap:hover, .pn .pap:focus-visible { transform:translateY(4px) rotate(2.5deg); outline:none; }
  .pn .pap b { font:700 clamp(9px,2.5vw,15px)/1 "ArchivoBtn",sans-serif; text-transform:uppercase; letter-spacing:.04em; white-space:nowrap; }
  .pn .pap small { font:700 clamp(10px,1vw,12px)/1 "ArchivoBtn",sans-serif; color:#ff2a3d; letter-spacing:.1em; }
  .pn .pap.pronto { cursor:default; } .pn .pap.pronto b { opacity:.45; } .pn .pap.pronto:hover { transform:none; }
  .pn .cel.ida .pap { transform:translateY(130%) rotate(24deg); opacity:0; pointer-events:none; transition:transform .7s cubic-bezier(.5,0,1,.6), opacity .5s .3s; }
  .pn .ficha { width:min(92vw,860px); margin:clamp(16px,2.6vmin,28px) auto 0; min-height:46px; display:flex; flex-wrap:wrap; gap:8px 14px; align-items:center; justify-content:center; }
  .pn .ficha .dato { display:inline-flex; align-items:center; gap:10px; animation:pnEntra .5s cubic-bezier(.3,1.4,.5,1) both; }
  @keyframes pnEntra { from { translate:0 -22px; opacity:0; rotate:-6deg; } }
  .pn .ficha .dato { max-width:100%; } .pn .ficha .dato .pil:first-of-type { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; display:block; }
  .pn .q { font:600 11px/1 "ArchivoBtn",sans-serif; letter-spacing:.14em; text-transform:uppercase; opacity:.7; }
  .pn .base { width:min(92vw,860px); margin:clamp(18px,3vmin,34px) auto 0; padding-top:14px; border-top:1px solid rgba(251,230,212,.22); display:flex; flex-wrap:wrap; gap:10px 24px; align-items:center; justify-content:space-between; font:400 11px/1.3 "ArchivoBtn",sans-serif; letter-spacing:.1em; text-transform:uppercase; }
  .pn .base span { opacity:.65; }
  .pn .arriba { appearance:none; border:0; cursor:pointer; padding:.9em 1.4em; border-radius:999px; background:#fbe6d4; color:#2e2a26; font:600 11px/1 "ArchivoBtn",sans-serif; letter-spacing:.1em; text-transform:uppercase; }
  .pn .pil { display:inline-flex; align-items:center; padding:.8em 1.3em; border-radius:999px; background:#fbe6d4; color:#2e2a26; font:600 13px/1 "ArchivoBtn",sans-serif; letter-spacing:.06em; text-transform:uppercase; text-decoration:none; border:0; cursor:pointer; }
  .pn .pil.suave { background:transparent; color:#fbe6d4; box-shadow:inset 0 0 0 1.5px #fbe6d4; }
  @media (max-width:600px) { .pn .base span:nth-child(2) { display:none; } }
  @media (prefers-reduced-motion:reduce) { .pn .pap, .pn .cel.ida .pap { transition:none; } .pn .ficha .dato { animation:none; } }
  `;
  const ff = document.createElement('style');
  ff.textContent = `@font-face{font-family:"PnBarlow";font-weight:400;src:url("${base}fuentes/barlow/Barlow-Regular.ttf")} @font-face{font-family:"PnBarlow";font-weight:600 800;src:url("${base}fuentes/barlow/Barlow-Bold.ttf")} @font-face{font-family:"PnHyper";src:url("${base}fuentes/Punksandskins/OTF/punksandskins.otf")}`;
  document.head.appendChild(ff);
  const host = document.createElement('div'); host.id = 'pn-host'; host.style.cssText = 'display:block;position:relative;z-index:30';
  const sh = host.attachShadow({ mode:'open' });
  const st = document.createElement('style'); st.textContent = css; sh.appendChild(st);
  const f = document.createElement('footer'); f.className = 'pn'; f.id = 'pn';
  const cin = base + 'img/papel/cinta-scotch.png';
  f.innerHTML = `
  <div class="vol">
    <img class="cinta a" src="${cin}" alt=""><img class="cinta b" src="${cin}" alt="">
    <div class="hoja">
      <p class="sobre">Natalia Ortino · Diseño gráfico</p>
      <h2 class="hola">¿Ha<em>bla</em>mos?</h2>
      <div class="fila2">
        <p class="txt"><b>Disponible para proyectos independientes y para formar parte de equipos creativos.</b> Si tenés una idea o una colaboración en mente, escribime.</p>
        <p class="nota"><svg viewBox="0 0 50 44" aria-hidden="true"><path d="M30 6 C 8 12, 8 32, 26 40 M12 36 L27 41 L28 25"/></svg>arrancá un papelito</p>
      </div>
    </div>
    <div class="paps" id="pnTiras">${DATOS.map((d, i) => `<div class="cel"><span class="hueco"></span><button type="button" class="pap${d.pronto ? ' pronto' : ''}" ${d.pronto ? 'disabled' : `data-i="${i}"`}><b>${d.q}</b></button></div>`).join('')}</div>
  </div>
  <div class="ficha" id="pnFicha" aria-live="polite"><span class="q" id="pnGuia">Tocá un papelito para ver el dato</span></div>
  <div class="base"><span>© 2026 Natalia Ortino · Margen de error</span><span>Hecho a mano · HTML, CSS y paciencia</span><button type="button" class="arriba" id="pnArriba">↑ Volver arriba</button></div>`;
  sh.appendChild(f); document.body.appendChild(host);
  const ficha = f.querySelector('#pnFicha');
  f.querySelector('#pnTiras').addEventListener('click', e => {
    const t = e.target.closest('.pap'); if (!t || t.disabled) return;
    const cel = t.parentElement; if (cel.classList.contains('ida')) return;
    const d = DATOS[+t.dataset.i]; cel.classList.add('ida'); const g = f.querySelector('#pnGuia'); if (g) g.remove();
    const el = document.createElement('div'); el.className = 'dato';
    el.innerHTML = `<span class="q">${d.q}</span><a class="pil" href="${d.h}" target="_blank" rel="noopener">${d.v}</a>` + (d.t === 'mail' ? `<button type="button" class="pil suave" data-c="${d.v}">Copiar</button>` : '');
    setTimeout(() => { ficha.appendChild(el); if (!f.querySelector('#pnRe')) { const r = document.createElement('button'); r.type = 'button'; r.id = 'pnRe'; r.className = 'pil suave'; r.textContent = '↺ Pegar los papelitos de nuevo'; ficha.appendChild(r); } else ficha.appendChild(f.querySelector('#pnRe')); }, 450);
  });
  ficha.addEventListener('click', e => { if (e.target.closest('#pnRe')) { f.querySelectorAll('.cel.ida').forEach(c => c.classList.remove('ida')); ficha.innerHTML = '<span class="q" id="pnGuia">Tocá un papelito para ver el dato</span>'; return; } const b = e.target.closest('[data-c]'); if (!b) return; if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.c); b.textContent = '¡Copiado!'; setTimeout(() => { b.textContent = 'Copiar'; }, 1600); });
  f.querySelector('#pnArriba').addEventListener('click', () => scrollTo({ top:0, behavior:'smooth' }));
})();

// Footer de contacto: "¿Hablamos?" inclinado sobre bloque rojo, cinta "Escribime" y datos con botón de copiar.
// Los datos se cambian acá, en un solo lugar. (Versión anterior, el volante arrugado con papelitos: ver historial de git.)
(() => {
  if (document.getElementById('pn-host')) return;
  const DATOS = [
    { q:'Mail',      v:'nmortino@gmail.com',    h:'mailto:nmortino@gmail.com', c:'nmortino@gmail.com' },
    { q:'WhatsApp',  v:'+34 665 575134',        h:'https://wa.me/34665575134', c:'+34 665 575134' },
    { q:'Instagram', v:'@nato.ortino',          h:'https://www.instagram.com/nato.ortino/', c:'@nato.ortino' },
    { q:'LinkedIn',  v:'Natalia Ortino',        h:'https://www.linkedin.com/in/natalia-maria-ortino-biscione-0a6221170', c:'https://www.linkedin.com/in/natalia-maria-ortino-biscione-0a6221170' },
    { q:'Behance',   v:'Natalia Ortino',        h:'https://www.behance.net/nataliaortino', c:'https://www.behance.net/nataliaortino' }
  ];
  const base = (document.currentScript && document.currentScript.src) ? new URL('.', document.currentScript.src).href : '';
  const css = `
  :host { display:block; }
  .pn { --negro:#2e2a26; --claro:#f4efe6; --rojo:#ff2a3d; --pad:max(5vw, calc((100vw - 1200px) / 2)); position:relative; background:var(--negro); color:var(--claro); overflow:hidden; padding:clamp(40px,7vw,90px) 0 0; font:400 17px/1.5 "PnBarlow","Barlow",sans-serif; }
  .pn * { box-sizing:border-box; margin:0; padding:0; }
  .pn .cab { position:relative; z-index:5; height:0; padding:0 var(--pad); font:600 12px/1 "PnArch","ArchivoBtn",sans-serif; letter-spacing:.14em; text-transform:uppercase; color:var(--rojo); }
  .pn .c26 { position:absolute; right:-2vw; bottom:4vw; font:800 clamp(220px,46vw,760px)/.75 "PnBC",sans-serif; color:var(--claro); opacity:.1; filter:blur(7px); pointer-events:none; user-select:none; }
  .pn .banda { position:relative; margin:clamp(24px,4vw,56px) -6vw 0; height:clamp(190px,32vw,470px); }
  .pn .cab img { position:absolute; left:calc(var(--pad) - 1vw); top:1.2vw; width:clamp(250px,30vw,460px); height:auto; rotate:5deg; filter:drop-shadow(0 6px 8px rgba(0,0,0,.35)); pointer-events:none; }
  .pn .rojo { position:absolute; inset:0; background:var(--rojo); rotate:-3.5deg; }
  .pn .hab { position:absolute; left:calc(6vw + var(--pad)); right:0; top:50%; translate:0 -50%; rotate:-3.5deg; font:800 clamp(88px,17.6vw,300px)/.82 "PnBC",sans-serif; text-transform:uppercase; color:var(--negro); white-space:nowrap; filter:url(#pnpica); letter-spacing:-.01em; }
  .pn .flecha { position:absolute; right:calc(6vw + var(--pad)); bottom:12%; width:clamp(48px,7vw,110px); rotate:-3.5deg; }
  .pn .flecha path { fill:none; stroke:var(--negro); stroke-width:7; stroke-linecap:round; stroke-linejoin:round; }
  .pn .cinta { position:relative; z-index:2; margin:clamp(-26px,-2vw,-10px) -6vw 0; rotate:2.2deg; background:var(--claro); color:var(--negro); overflow:hidden; white-space:nowrap; padding:.22em 0 .12em; font:400 clamp(26px,3.6vw,56px)/1 "PnHyper",cursive; text-transform:uppercase; letter-spacing:.03em; }
  .pn .cinta span { font-size:.7em; display:inline-block; animation:pnCorre 28s linear infinite; padding-right:.5em; }
  @keyframes pnCorre { to { transform:translateX(-50%); } }
  .pn .cuerpo { position:relative; display:grid; gap:34px 5vw; grid-template-columns:1fr; padding:clamp(34px,5vw,64px) var(--pad) clamp(30px,4vw,50px); }
  @media (min-width:900px) { .pn .cuerpo { grid-template-columns:minmax(0,5fr) minmax(0,7fr); } }
  .pn .txt p { max-width:26em; text-align:left; }
  .pn .txt .disp { font:600 12px/1.3 "PnArch","ArchivoBtn",sans-serif; letter-spacing:.14em; text-transform:uppercase; margin-bottom:14px; }
  .pn .txt .nota { margin-top:22px; font:400 clamp(19px,1.8vw,26px)/1.05 "PnHyper",cursive; text-transform:uppercase; color:var(--rojo); rotate:-2deg; display:inline-block; }
  .pn ul { list-style:none; display:grid; position:relative; }
  .pn li { display:grid; grid-template-columns:6.5em 1fr auto; align-items:center; gap:6px 14px; padding:clamp(10px,1.1vw,15px) 0; position:relative; }
  .pn li::before { content:""; position:absolute; left:0; right:0; top:0; height:6px; background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 6' preserveAspectRatio='none'><path d='M2 3 C 50 1, 100 5, 160 3 S 260 4, 298 2' fill='none' stroke='%23f4efe6' stroke-opacity='.45' stroke-width='1.4' stroke-linecap='round'/></svg>") center/100% 100% no-repeat; }
  .pn .q { font:600 12px/1 "PnArch","ArchivoBtn",sans-serif; letter-spacing:.14em; text-transform:uppercase; opacity:.6; }
  .pn li a.v b { font-weight:inherit; font-variation-settings:"wdth" 78, "wght" var(--w); }
  .pn li a.v { justify-self:start; font:400 clamp(19px,1.9vw,27px)/1.15 "PnAV","ArchivoBtn",sans-serif; color:var(--claro); text-decoration:none; overflow-wrap:anywhere; }
  .pn li a.v:hover, .pn li a.v:focus-visible { text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:.2em; outline:none; }
  .pn .cp { position:relative; appearance:none; border:0; cursor:pointer; width:38px; height:38px; border-radius:999px; background:transparent; color:var(--claro); box-shadow:inset 0 0 0 1.5px rgba(244,239,230,.55); display:grid; place-items:center; -webkit-tap-highlight-color:transparent; transition:background .2s, color .2s, box-shadow .2s; }
  .pn .cp svg { width:19px; height:19px; fill:none; stroke:currentColor; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }
  .pn .cp:hover, .pn .cp:focus-visible { background:var(--claro); color:var(--negro); outline:none; box-shadow:none; }
  .pn .cp::after { content:attr(data-tip); position:absolute; right:calc(100% + 8px); top:50%; translate:6px -50%; background:var(--claro); color:var(--negro); font:600 11px/1 "PnArch","ArchivoBtn",sans-serif; letter-spacing:.1em; text-transform:uppercase; padding:.6em .9em; border-radius:999px; white-space:nowrap; opacity:0; pointer-events:none; transition:opacity .15s, translate .15s; }
  .pn .cp:hover::after, .pn .cp:focus-visible::after, .pn .cp.ok::after { opacity:1; translate:0 -50%; }
  .pn .pie { display:flex; flex-wrap:wrap; gap:10px 22px; align-items:center; justify-content:space-between; padding:18px var(--pad) 26px; font:400 13px/1.3 "PnBarlow",sans-serif; }
  .pn .pie span { opacity:.7; }
  .pn .arriba { appearance:none; border:0; cursor:pointer; padding:.9em 1.4em; border-radius:999px; background:var(--claro); color:var(--negro); font:600 11px/1 "PnArch","ArchivoBtn",sans-serif; letter-spacing:.1em; text-transform:uppercase; }
  @media (max-width:560px) {
    .pn .banda { height:92vw; }
    .pn .cab img { top:-1vw; width:64vw; }
    .pn .hab { font-size:30vw; line-height:.98; left:calc(6vw + 4vw); } .pn .hab span { display:block; }
    .pn li { grid-template-columns:1fr auto; } .pn li .q { grid-column:1/-1; }
    .pn li a.v { font-size:clamp(19px,5.4vw,24px); }
  }
  @media (prefers-reduced-motion:reduce) { .pn .cinta span { animation:none; } }
  `;
  const ff = document.createElement('style');
  ff.textContent = `@font-face{font-family:"PnAV";font-weight:100 900;font-stretch:62% 125%;src:url("${base}fuentes/archivo.ttf")} @font-face{font-family:"PnBarlow";font-weight:400;src:url("${base}fuentes/barlow/Barlow-Regular.ttf")} @font-face{font-family:"PnBarlow";font-weight:600 800;src:url("${base}fuentes/barlow/Barlow-Bold.ttf")} @font-face{font-family:"PnBC";font-weight:800;src:url("${base}fuentes/barlow/BarlowCondensed-ExtraBold.ttf")} @font-face{font-family:"PnArch";font-weight:600;src:url("${base}fuentes/barlow/BarlowSemiCondensed-SemiBold.ttf")} @font-face{font-family:"PnHyper";src:url("${base}fuentes/Punksandskins/OTF/punksandskins.otf")}`;
  document.head.appendChild(ff);
  const host = document.createElement('div'); host.id = 'pn-host'; host.style.cssText = 'display:block;position:relative;z-index:30';
  const sh = host.attachShadow({ mode:'open' });
  const st = document.createElement('style'); st.textContent = css; sh.appendChild(st);
  const CUR = [250, 400, 600, 800, 600, 400, 250];
  const mezcla = t => { const l = [...t], n = l.length; return l.map((c, k) => { const x = k / Math.max(1, n - 1) * (CUR.length - 1), i = Math.min(CUR.length - 2, Math.floor(x)), w = Math.round(CUR[i] + (CUR[i + 1] - CUR[i]) * (x - i)); return `<b style="--w:${w}">${c}</b>`; }).join(''); };
  const icono = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2"/><path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5"/></svg>';
  const f = document.createElement('footer'); f.className = 'pn'; f.id = 'pn'; f.setAttribute('aria-label', 'Contacto');
  f.innerHTML = `
  <svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="pnpica"><feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="2" seed="6" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  22 0 0 0 -15.4" result="h"/><feComposite in="SourceGraphic" in2="h" operator="out" result="p"/><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="3" result="w"/><feDisplacementMap in="p" in2="w" scale="5"/></filter></svg>
  <div class="c26" aria-hidden="true">©26</div>
  <p class="cab"><img src="${base}img/trabajos/contacto-cinta.webp?v=1" alt="Contacto" width="1000" height="339"></p>
  <div class="banda">
    <div class="rojo" aria-hidden="true"></div>
    <h2 class="hab" aria-label="¿Hablamos?"><span>¿Habla</span><span>mos?</span></h2>
    <svg class="flecha" viewBox="0 0 100 60" aria-hidden="true"><path d="M4 32 C 30 28, 55 34, 92 30 M68 8 C 78 18, 88 24, 94 30 C 88 38, 78 46, 66 54"/></svg>
  </div>
  <div class="cinta" aria-hidden="true"><span>Escribime · Escribime · Escribime · Escribime · Escribime · Escribime · Escribime · Escribime · </span></div>
  <div class="cuerpo">
    <div class="txt">
      <p class="disp">[ Disponible para proyectos independientes y equipos creativos ]</p>
      <p>Si tenés una idea o una colaboración en mente, escribime.</p>
      <span class="nota">¡Mandame un mensaje!</span>
    </div>
    <ul>${DATOS.map((d, i) => `<li><span class="q">${d.q}</span><a class="v" href="${d.h}" aria-label="${d.v}"${d.h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${mezcla(d.v)}</a><button type="button" class="cp" data-i="${i}" data-tip="Copiar" aria-label="Copiar ${d.q}">${icono}</button></li>`).join('')}</ul>
  </div>
  <div class="pie"><span>© 2026 Natalia Ortino · Hecho a mano · HTML, CSS y paciencia</span><button type="button" class="arriba" id="pnArriba">↑ Volver arriba</button></div>`;
  sh.appendChild(f); document.body.appendChild(host);
  f.addEventListener('click', e => {
    const b = e.target.closest('.cp'); if (!b) return;
    const txt = DATOS[+b.dataset.i].c;
    const listo = () => { b.dataset.tip = '¡Copiado!'; b.classList.add('ok'); clearTimeout(b._t); b._t = setTimeout(() => { b.classList.remove('ok'); b.dataset.tip = 'Copiar'; }, 1500); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(listo, listo);
    else { const t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (_) {} t.remove(); listo(); }
  });
  f.querySelector('#pnArriba').addEventListener('click', () => scrollTo({ top:0, behavior:'smooth' }));
})();

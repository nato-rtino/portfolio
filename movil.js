/* Visor para celular (vertical): una tira que se pasa sola y también con el dedo.
   Uso: MovilLibro(elemento, [{src, cap, sub, v:'h'|'v', mitad:'izq'|'der', grande}], {auto:true})
   v:'h' = pliego apaisado, v:'v' = página vertical. Al tocar una imagen se amplía; los pliegos apaisados se giran para llenar la pantalla. */
(() => {
  const css = `
  .ml { position:relative; color:inherit; }
  .ml-pista { display:flex; gap:12px; overflow-x:auto; scroll-snap-type:x mandatory; padding:0 4vw; scrollbar-width:none; overscroll-behavior-x:contain; position:relative; }
  .ml-pista::-webkit-scrollbar { display:none; }
  .ml-s { flex:none; margin:0; scroll-snap-align:center; }
  .ml-h { width:min(92vw,900px); } .ml-m { width:min(88vw,700px); } .ml-v { width:min(68vw,420px); }
  .ml-s button { display:block; width:100%; padding:0; border:0; background:none; cursor:zoom-in; color:inherit; }
  .ml-s img, .ml-s .ml-img { display:block; width:100%; height:auto; border-radius:4px; box-shadow:0 12px 30px rgba(0,0,0,.4); background-color:#e9e6dc; }
  .ml-s .ml-img { aspect-ratio:5/4; background-repeat:no-repeat; }
  .ml-s figcaption { margin-top:1.2vh; font:600 12px/1.25 "ArchivoBtn","Helvetica Neue",Arial,sans-serif; text-transform:uppercase; letter-spacing:.12em; opacity:.85; }
  .ml-s figcaption small { display:block; margin-top:.4em; font:400 13px/1.3 "Barlow",sans-serif; letter-spacing:.02em; text-transform:none; opacity:.75; }
  .ml-cuenta { margin-top:2.4vh; text-align:center; font:600 12px/1 "ArchivoBtn","Helvetica Neue",Arial,sans-serif; letter-spacing:.14em; text-transform:uppercase; opacity:.8; }
  .ml-barra { margin:1.4vh auto 0; width:40vw; height:3px; background:currentColor; opacity:.18; position:relative; }
  .ml-barra i { position:absolute; left:0; top:0; bottom:0; background:currentColor; width:0; transition:width .4s; }
  .ml-lb { position:fixed; inset:0; z-index:80; background:rgba(20,18,16,.97); display:none; overflow:hidden; cursor:zoom-out; }
  .ml-lb.on { display:block; }
  .ml-lb img { position:absolute; left:50%; top:50%; max-width:none; object-fit:contain; transform:translate(-50%,-50%); }
  .ml-lb img.gira { width:100vh; width:100dvh; height:100vw; transform:translate(-50%,-50%) rotate(90deg); }
  .ml-lb img.recto { width:100vw; height:100vh; height:100dvh; }
  .ml-lb span { position:absolute; left:0; right:0; bottom:2vh; text-align:center; font:400 12px/1 "ArchivoBtn","Helvetica Neue",Arial,sans-serif; letter-spacing:.1em; text-transform:uppercase; color:#fbe6d4; opacity:.6; pointer-events:none; }
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  // zoom con pellizco, doble toque y deslizar entre imágenes: PhotoSwipe (vendor/pswp)
  const base = (document.currentScript && document.currentScript.src) ? new URL('.', document.currentScript.src).href : new URL('.', location.href).href;
  const medida = src => new Promise(r => { const i = new Image(); i.onload = () => r({ src, width:i.naturalWidth, height:i.naturalHeight }); i.onerror = () => r({ src, width:1600, height:1200 }); i.src = src; });
  let psw;
  const ampliarGaleria = async (lista, k) => {
    if (!psw) { const [m] = await Promise.all([import(base + 'vendor/pswp/photoswipe.esm.min.js')]); psw = m.default; if (!document.getElementById('pswp-css')) { const l = document.createElement('link'); l.id = 'pswp-css'; l.rel = 'stylesheet'; l.href = base + 'vendor/pswp/photoswipe.css'; document.head.appendChild(l); } }
    const items = await Promise.all(lista.map(x => typeof x === 'string' ? medida(x) : Promise.resolve(x)));
    const g = new psw({ dataSource:items, index:k, bgOpacity:.96, wheelToZoom:true, maxWidthToAnimate:0, showHideAnimationType:'fade', initialZoomLevel:'fit', secondaryZoomLevel:2.5, maxZoomLevel:5, closeTitle:'Cerrar', zoomTitle:'Zoom', arrowPrevTitle:'Anterior', arrowNextTitle:'Siguiente', counter:true });
    g.init();
  };
  const cssM = `
  .mm { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; padding:0 4vw; }
  .mm button { display:block; width:100%; padding:0; border:0; background:rgba(251,230,212,.07); border-radius:4px; cursor:zoom-in; aspect-ratio:var(--asp,4/3); overflow:hidden; color:inherit; position:relative; }
  .mm img { width:100%; height:100%; object-fit:contain; display:block; }
  .mm span { position:absolute; left:0; right:0; bottom:0; padding:14px 6px 5px; background:linear-gradient(transparent, rgba(0,0,0,.55)); color:#fbe6d4; font:600 9.5px/1.15 "ArchivoBtn","Helvetica Neue",Arial,sans-serif; letter-spacing:.1em; text-transform:uppercase; text-align:left; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  @media (min-width:768px){ .mm { grid-template-columns:repeat(var(--dc,4),minmax(0,1fr)) !important; box-sizing:border-box; width:min(98vw,2200px); margin-left:calc(50% - min(49vw,1100px)); padding:0 1vw; gap:clamp(12px,1.2vw,22px); } .mm button:last-child:nth-child(4n+1) { grid-column:2 / span 2; } }
  `;
  const st2 = document.createElement('style'); st2.textContent = cssM; document.head.appendChild(st2);
  window.MovilZoom = (lista, k) => ampliarGaleria(lista, k || 0);
  window.MovilMosaico = (host, items, op = {}) => {
    host.innerHTML = `<div class="mm" style="${op.cols ? `grid-template-columns:repeat(${op.cols},minmax(0,1fr));` : ''}${op.aspecto ? `--asp:${op.aspecto};` : ''}--dc:${op.dcols||4};">${items.map((it, i) => `<button type="button" data-i="${i}" aria-label="Ampliar: ${it.cap || i + 1}"><img src="${it.src}" alt="${it.cap || ''}" loading="lazy"><span>${it.cap || ''}</span></button>`).join('')}</div>`;
    host.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (!b) return; const it = items[+b.dataset.i]; ampliarGaleria(items.map(x => x.grande || x.src), +b.dataset.i); });
  };
  window.MovilLibro = (host, items, op = {}) => {
    host.classList.add('ml');
    host.innerHTML = `<div class="ml-pista">${items.map((it, i) => `<figure class="ml-s ${it.mitad || it.v === 'm' ? 'ml-m' : it.v === 'v' ? 'ml-v' : 'ml-h'}"><button type="button" data-i="${i}" aria-label="Ampliar: ${it.cap || i + 1}">${it.mitad ? `<div class="ml-img" role="img" aria-label="${it.cap || ''}" style="background-image:url(${it.src});background-size:200% 100%;background-position:${it.mitad === 'izq' ? '0' : '100%'} 0"></div>` : `<img src="${it.src}" alt="${it.cap || ''}" ${i < 2 ? '' : 'loading="lazy"'}>`}</button><figcaption>${it.cap || ''}${it.sub ? `<small>${it.sub}</small>` : ''}</figcaption></figure>`).join('')}</div><div class="ml-cuenta"></div><div class="ml-barra"><i></i></div>`;
    const pista = host.querySelector('.ml-pista'), hijos = [...pista.children], cuenta = host.querySelector('.ml-cuenta'), prog = host.querySelector('.ml-barra i');
    let k = 0, tocado = false, visible = false;
    const marca = () => { const c = pista.scrollLeft + pista.clientWidth / 2; let m = 0, d = 1e9; hijos.forEach((h, i) => { const q = Math.abs(h.offsetLeft + h.offsetWidth / 2 - c); if (q < d) { d = q; m = i; } }); k = m; cuenta.textContent = `${k + 1} / ${items.length}`; prog.style.width = ((k + 1) / items.length * 100) + '%'; };
    const ir = i => { const h = hijos[i]; pista.scrollTo({ left: h.offsetLeft - (pista.clientWidth - h.offsetWidth) / 2, behavior: 'smooth' }); };
    pista.addEventListener('scroll', marca, { passive:true }); marca();
    pista.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (!b) return; tocado = true; const it = items[+b.dataset.i]; ampliarGaleria(items.map(x => x.grande || x.src), +b.dataset.i); });
    ['touchstart', 'pointerdown', 'wheel'].forEach(ev => pista.addEventListener(ev, () => { tocado = true; }, { passive:true }));
    if (op.auto !== false && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold:.6 }).observe(host);
      setInterval(() => { if (tocado || !visible) return; ir((k + 1) % items.length); }, op.cada || 3400);
    }
    return { ir };
  };
  // tiras que se desplazan al costado: flechas a los lados y, en las de mockups, avance lento y solo, en bucle
  const cssT = `
  .mt-w { position:relative; }
  .mt-b { position:absolute; top:50%; translate:0 -50%; z-index:4; appearance:none; border:0; width:46px; height:46px; border-radius:50%; background:#fbe6d4; color:#2e2a26; font:700 20px/1 "ArchivoBtn","Helvetica Neue",Arial,sans-serif; cursor:pointer; display:grid; place-items:center; transition:opacity .25s; padding:0; }
  .mt-b.a { left:max(8px, calc(var(--pad,4vw) - 23px)); } .mt-b.s { right:max(8px, calc(var(--pad,4vw) - 23px)); }
  .mt-b:disabled { opacity:0; pointer-events:none; }
  @media (max-width:767px) { .mt-b { width:38px; height:38px; font-size:17px; } .mt-b.a { left:6px; } .mt-b.s { right:6px; } }
  `;
  const stT = document.createElement('style'); stT.textContent = cssT; document.head.appendChild(stT);
  window.MovilTira = (t, op = {}) => {
    if (!t || t.dataset.mt) return; t.dataset.mt = '1';
    const w = document.createElement('div'); w.className = 'mt-w'; t.parentNode.insertBefore(w, t); w.appendChild(t);
    const a = document.createElement('button'), s = document.createElement('button');
    a.type = s.type = 'button'; a.className = 'mt-b a'; s.className = 'mt-b s'; a.textContent = '←'; s.textContent = '→'; a.setAttribute('aria-label', 'Anterior'); s.setAttribute('aria-label', 'Siguiente');
    w.append(a, s);
    const orig = [...t.children], N = orig.length;
    const bucle = !!op.auto && N > 1;
    if (bucle) {
      // cinta sin fin: se repiten las piezas a ambos lados y, al llegar a un extremo, se salta una vuelta
      const clon = () => orig.map((b, i) => { const c = b.cloneNode(true); c.dataset.cl = i; c.setAttribute('aria-hidden', 'true'); c.tabIndex = -1; c.querySelectorAll('button,a').forEach(x => { x.tabIndex = -1; }); return c; });
      t.prepend(...clon()); t.append(...clon());
      t.style.scrollSnapType = 'none';
      t.addEventListener('click', e => { const c = e.target.closest('[data-cl]'); if (!c) return; e.stopPropagation(); e.preventDefault(); const o = orig[+c.dataset.cl]; (o.querySelector('button,a,img') && o.tagName !== 'BUTTON' && o.tagName !== 'A' && o.tagName !== 'IMG' ? o.querySelector('button,a,img') : o).dispatchEvent(new MouseEvent('click', { bubbles:true })); }, true);
    }
    const W = () => bucle ? t.children[N].offsetLeft - t.children[0].offsetLeft : 0;
    const centrar = () => { if (bucle) t.scrollLeft = W(); };
    const paso = () => ((t.children[0] ? t.children[0].getBoundingClientRect().width : 300) + 14);
    const estado = () => { if (bucle) { a.disabled = s.disabled = false; return; } a.disabled = t.scrollLeft < 8; s.disabled = t.scrollLeft > t.scrollWidth - t.clientWidth - 8; };
    let salto = false;
    const ajusta = () => { if (!bucle || salto) return; const L = W(); if (!L) return; if (t.scrollLeft < L * .5) { salto = true; t.scrollLeft += L; salto = false; } else if (t.scrollLeft > L * 1.5) { salto = true; t.scrollLeft -= L; salto = false; } };
    t.addEventListener('scroll', () => { ajusta(); estado(); }, { passive:true }); addEventListener('resize', () => { centrar(); estado(); }); estado();
    if (bucle) { centrar(); setTimeout(centrar, 400); addEventListener('load', () => setTimeout(centrar, 300)); }
    let quieta = false, tmr = 0;
    const parar = (ms = 6000) => { quieta = true; clearTimeout(tmr); tmr = setTimeout(() => { quieta = false; }, ms); };
    a.onclick = () => { parar(); t.scrollBy({ left:-paso(), behavior:'smooth' }); };
    s.onclick = () => { parar(); t.scrollBy({ left:paso(), behavior:'smooth' }); };
    ['touchstart', 'wheel', 'keydown'].forEach(ev => t.addEventListener(ev, () => parar(), { passive:true }));
    t.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { quieta = true; clearTimeout(tmr); } });
    t.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') parar(800); });
    // arrastrar con el mouse
    let dn = false, x0 = 0, s0 = 0, mov = false;
    t.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; dn = true; mov = false; x0 = e.clientX; s0 = t.scrollLeft; });
    addEventListener('pointermove', e => { if (!dn) return; const d = e.clientX - x0; if (Math.abs(d) > 6) mov = true; if (mov) t.scrollLeft = s0 - d; });
    addEventListener('pointerup', () => { dn = false; }); t.addEventListener('click', e => { if (mov) { e.stopPropagation(); e.preventDefault(); mov = false; } }, true);
    if (bucle && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      let vis = false, x = 0, ult = performance.now();
      new IntersectionObserver(es => { vis = es[0].isIntersecting; }, { threshold:.2 }).observe(t);
      const anda = n => { const dt = Math.min(64, n - ult); ult = n; if (vis && !quieta && !dn) { x += dt * .045; if (Math.abs(t.scrollLeft - Math.round(x)) > 3) x = t.scrollLeft; const antes = t.scrollLeft; t.scrollLeft = x; if (t.scrollLeft === antes && x - antes > 1) x = antes; } else x = t.scrollLeft; requestAnimationFrame(anda); };
      requestAnimationFrame(anda);
    }
  };
  const iniciar = () => {
    document.querySelectorAll('.mp-tira, .mi-tira, #tiraCoach, #tiraKit').forEach(t => MovilTira(t, { auto:true }));
    document.querySelectorAll('.tira, .rail').forEach(t => { if (!t.closest('#lista, .estante') && !t.classList.contains('va') && !t.classList.contains('vuelve') && t.id !== 'tiraCoach' && t.id !== 'tiraKit' && t.scrollWidth > t.clientWidth + 20) MovilTira(t); });
  };
  addEventListener('DOMContentLoaded', () => setTimeout(iniciar, 300)); addEventListener('load', () => setTimeout(iniciar, 800));
  // pista de "arrastrá para girarlo": flecha roja que sale del costado del objeto, solo en pantallas anchas
  const stG = document.createElement('style'); stG.textContent = `.mg { position:absolute; top:50%; z-index:5; display:flex; align-items:center; gap:10px; translate:0 -50%; pointer-events:none; font:400 clamp(18px,1.7vw,24px)/1.1 "Hypercrack",cursive; text-transform:uppercase; color:#ff2a3d; opacity:0; transition:opacity .4s; white-space:nowrap; } .mg.on { opacity:1; } .mg svg { width:clamp(56px,6vw,90px); height:auto; flex:none; } .mg svg path { fill:none; stroke:#ff2a3d; stroke-width:3; stroke-linecap:round; stroke-linejoin:round; } @media (max-width:767px) { .mg { display:none; } }`; document.head.appendChild(stG);
  window.MovilGesto = (esc, obj, op = {}) => {
    const g = document.createElement('div'); g.className = 'mg'; g.setAttribute('aria-hidden', 'true');
    g.innerHTML = '<svg viewBox="0 0 90 40"><path d="M4 28 C 30 4, 58 4, 84 20 M70 8 L85 20 L68 30"/></svg><span>' + (op.texto || 'Arrastralo para darlo vuelta') + '</span>';
    esc.appendChild(g); let usado = false;
    esc.addEventListener('pointerdown', () => { usado = true; g.classList.remove('on'); });
    return v => {
      if (usado || !v || innerWidth < 768) { g.classList.remove('on'); return; }
      const e = esc.getBoundingClientRect(), b = obj ? obj.getBoundingClientRect() : null;
      let x = b && b.width > 4 ? b.right - e.left + 14 : e.width / 2 + (op.dx ? op.dx() : 160);
      g.style.left = Math.max(8, Math.min(x, e.width - g.offsetWidth - 8)) + 'px'; g.classList.add('on');
    };
  };
})();

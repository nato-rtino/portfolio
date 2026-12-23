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
  .mm span { position:absolute; left:0; right:0; bottom:0; padding:14px 6px 5px; background:linear-gradient(transparent, rgba(0,0,0,.55)); color:#fbe6d4; font:600 9.5px/1.15 "ArchivoBtn","Helvetica Neue",Arial,sans-serif; letter-spacing:.1em; text-transform:uppercase; text-align:left; }
  @media (min-width:768px){ .mm { grid-template-columns:repeat(var(--dc,3),minmax(0,1fr)) !important; padding:0 var(--pad,4vw); gap:14px; } }
  `;
  const st2 = document.createElement('style'); st2.textContent = cssM; document.head.appendChild(st2);
  window.MovilZoom = (lista, k) => ampliarGaleria(lista, k || 0);
  window.MovilMosaico = (host, items, op = {}) => {
    host.innerHTML = `<div class="mm" style="${op.cols ? `grid-template-columns:repeat(${op.cols},minmax(0,1fr));` : ''}${op.aspecto ? `--asp:${op.aspecto};` : ''}--dc:${op.dcols||3};">${items.map((it, i) => `<button type="button" data-i="${i}" aria-label="Ampliar: ${it.cap || i + 1}"><img src="${it.src}" alt="${it.cap || ''}" loading="lazy"><span>${it.cap || ''}</span></button>`).join('')}</div>`;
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
})();

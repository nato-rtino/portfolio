// Botones: parte el texto en letras para dar a cada letra un peso distinto de Archivo condensada: 150-350-600-900-600-350-150 a lo largo de la palabra (fijo, sin animación).
(() => {
  const armar = bt => {
    const crudo = [...bt.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim());
    if (bt.dataset.listo && !crudo) return; bt.dataset.listo = 1;
    [...bt.childNodes].forEach(n => {
      if (n.nodeType !== 3 || !n.nodeValue.trim()) { if (n.nodeType === 3) n.remove(); return; }
      const tx = document.createElement('span'); tx.className = 'tx';
      const txt = [...n.nodeValue.trim()], total = txt.filter(c => c !== ' ').length; let j = 0;
      const curva = [150, 350, 600, 900, 600, 350, 150];   // light → regular → semibold → black → semibold → regular → light
      const peso = t => { const x = t * (curva.length - 1), i = Math.min(curva.length - 2, Math.floor(x)); return Math.round(curva[i] + (curva[i + 1] - curva[i]) * (x - i)); };
      txt.forEach(ch => {
        const b = document.createElement('b'); b.textContent = ch === ' ' ? '\u00a0' : ch;
        const t = total > 1 ? Math.min(j, total - 1) / (total - 1) : .5;
        b.style.setProperty('--a', 68); b.style.setProperty('--w', peso(t));
        if (ch !== ' ') j++;
        tx.appendChild(b);
      });
      n.replaceWith(tx);
    });
  };
  const todos = () => document.querySelectorAll('.bt').forEach(armar);
  window.BotonesEn = root => { const t = () => root.querySelectorAll('.bt').forEach(armar); t(); new MutationObserver(t).observe(root, { childList:true, subtree:true }); };   // para contenido dentro de un Shadow DOM
  const iniciar = () => { todos(); new MutationObserver(todos).observe(document.body, { childList:true, subtree:true }); };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', iniciar) : iniciar();
})();

{
  const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M'
    : n >= 1e3 ? (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K' : String(Math.round(n));
  const vals = { ...STATS, total: STATS.tiktok + STATS.instagram + STATS.youtube };
  const els = [...document.querySelectorAll('[data-count]')];
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const paint = t => els.forEach(el => { el.textContent = fmt(vals[el.dataset.count] * t); });
  if (still) paint(1);
  else {
    const start = performance.now() + 350;
    const tick = now => {
      const p = Math.max(0, Math.min(1, (now - start) / 1500));
      paint(p === 1 ? 1 : 1 - Math.pow(1 - p, 3));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  document.getElementById('updated').textContent = 'Counts updated ' + STATS.updated;
}

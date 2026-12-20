// Waterlines in the closing panel. All drawing stays within the contact section.
(() => {
  const canvas = document.getElementById('weather');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const media = matchMedia('(prefers-reduced-motion: reduce)'),
    root = document.documentElement;
  let width,
    height,
    shown = false,
    frame = 0,
    time = 0,
    last = 0,
    target = 0,
    tilt = 0;
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const dpi = Math.min(1.5, devicePixelRatio);
    canvas.width = width * dpi;
    canvas.height = height * dpi;
    ctx.scale(dpi, dpi);
    start();
  }
  function start() {
    if (shown && !frame && !document.hidden) frame = requestAnimationFrame(render);
  }
  function render(t) {
    frame = 0;
    if (!shown || document.hidden) return;
    const moving = !media.matches && !root.classList.contains('paused');
    if (moving && t - last < 32) {
      start();
      return;
    }
    if (moving) {
      time += Math.min(0.06, (t - last) / 1000);
      tilt += (target - tilt) * 0.09;
    }
    last = t;
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 0.85;
    const unit = Math.min(150, width * 0.21, height * 0.26);
    for (let i = 0; i < 36; i++) {
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(225,185,116,' + (0.075 + i * 0.005) + ')';
      for (let x = 0; x <= width + 10; x += 9) {
        const u = x / width,
          s = i / 35;
        const y =
          height -
          42 -
          unit *
            (0.28 +
              s * 0.62 +
              Math.sin(u * 7.3 + s * 3 + time * 0.42 + tilt) * 0.37 +
              Math.sin(u * 4.6 - s * 2 - time * 0.33) * 0.28);
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    if (moving) start();
  }
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([v]) => {
    shown = v.isIntersecting;
    start();
  }).observe(canvas);
  new MutationObserver(start).observe(root, { attributeFilter: ['class'] });
  canvas.parentNode.addEventListener('pointermove', (e) => {
    target = e.clientX / width - 0.5;
  });
  document.addEventListener('visibilitychange', start);
  media.addEventListener('change', start);
  resize();
})();

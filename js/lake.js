// Screen-printed motion. Each canvas sleeps when it leaves the viewport.
(() => {
  'use strict';
  const root = document.documentElement,
    reduce = matchMedia('(prefers-reduced-motion:reduce)');
  const moving = () =>
    !reduce.matches && !root.classList.contains('paused') && !document.body.classList.contains('locked');
  const { sin, cos, PI, min, max, round, floor } = Math;
  function drawLoop(canvas, paint, limit) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => {};
    let id = 0,
      visible = false,
      previous = 0,
      t = 0;
    const start = () => {
      if (!id && visible && !document.hidden) id = requestAnimationFrame(draw);
    };
    function draw(ms) {
      id = 0;
      if (!visible || document.hidden) return;
      const animate = moving();
      if (animate && ms - previous < 1000 / limit) {
        start();
        return;
      }
      if (animate) t += min(0.09, (ms - previous) / 1000);
      previous = ms;
      paint(canvas, ctx, t);
      if (animate) start();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    observer.observe(canvas);
    const resize = new ResizeObserver(start);
    resize.observe(canvas);
    const changes = new MutationObserver(start);
    changes.observe(root, { attributeFilter: ['class', 'data-theme'] });
    changes.observe(document.body, { attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', start);
    reduce.addEventListener('change', start);
    return () => {
      observer.disconnect();
      resize.disconnect();
      changes.disconnect();
      visible = false;
      cancelAnimationFrame(id);
      document.removeEventListener('visibilitychange', start);
      reduce.removeEventListener('change', start);
    };
  }
  let stop;
  function loadProject(e) {
    if (stop) stop();
    const frame = document.querySelector('.field');
    if (!frame) return;
    const index =
      e?.detail ?? Number(document.querySelector('[data-slide][aria-pressed=true]')?.dataset.slide || 0);
    const ink = getComputedStyle(frame).getPropertyValue('--tone');
    let pointer = 0,
      goal = 0;
    frame.parentNode.onpointermove = (e) => {
      const r = frame.getBoundingClientRect();
      goal = (e.clientY - r.top) / r.height - 0.5;
    };
    frame.parentNode.onpointerleave = () => (goal = 0);
    stop = drawLoop(
      frame,
      (c, g, t) => {
        const w = c.clientWidth,
          h = c.clientHeight;
        if (!w || !h) return;
        if (c.width !== w || c.height !== h) {
          c.width = w;
          c.height = h;
        }
        g.clearRect(0, 0, w, h);
        g.fillStyle = ink;
        pointer += (goal - pointer) * 0.12;
        // Project a field of variable-size square lights onto an undulating surface.
        for (let i = 0; i < 49; i++) {
          const f = i / 48;
          for (let x = 1; x < w; x += 10) {
            const u = x / w;
            const v =
              sin(u * 5.3 + f * 4 + t * 0.65 + index * 0.87) * 0.147 + cos(u * 3 + f * 6 - t * 0.42) * 0.072;
            const y = h * (f * 1.23 - 0.1 + v + pointer * 0.08);
            if (y < 0 || y > h) continue;
            const size = 1 + round((0.5 + 0.5 * sin(f * 8 + u * 6 + index + t * 0.72)) * 2.4);
            g.globalAlpha = 0.08 + 0.155 * (size - 1) * 0.5;
            g.fillRect(x, round(y), size, size);
          }
        }
      },
      22,
    );
  }
  document.addEventListener('projectchange', loadProject);
  loadProject();
  // A pixel landscape on the shores of Toba. Original shapes built on an integer grid.
  const scene = document.createElement('canvas');
  document.querySelector('.footer-pixels').append(scene);
  const landscape = (canvas, g, t) => {
    const w = max(222, min(660, round(canvas.clientWidth / 2.6))),
      h = 94;
    if (canvas.width !== w) {
      canvas.width = w;
      canvas.height = h;
    }
    const box = (x, y, width, height, c) => {
      g.fillStyle = c;
      g.fillRect(round(x), round(y), width, height);
    };
    const black = '#201e1b',
      rust = '#b13913',
      gold = '#ffa561',
      sun = '#ffdf9c',
      light = '#ffd698';
    g.clearRect(0, 0, w, h);
    const a = round(w * 0.635);
    for (let y = -25; y < 25; y++) {
      const b = round(Math.sqrt(625 - y * y));
      box(a - b, 50 + y, 2 * b, 1, sun);
    }
    function ridge(base, amp, scale, color, offset) {
      for (let x = 0; x < w; x++) {
        const f = x * scale + offset,
          y = base + amp * (0.53 * sin(f) + 0.31 * cos(2.6 * f) + 0.09 * sin(6 * f) + 0.046 * sin(14 * f));
        box(x, y, 1, 68 - round(y), color);
      }
    }
    ridge(46, 12, 0.041, '#ee7134', 0.7);
    ridge(53, 10, 0.065, '#d95722', 2);
    ridge(61, 7, 0.081, rust, 4);
    box(0, 67, w, 28, '#f98845');
    for (let j = 0; j < 85; j++) {
      const x = (j * 71 + 4 * sin(0.2 * j + t * 0.95)) % w,
        y = 68 + ((j * 13) % 25);
      box(x, y, 3 + (j % 13), 1, '#dc652d');
    }
    for (let y = 67; y < 94; y += 2) {
      const b = round(7 + 9 * sin(y * 22 + t * 1.86) + (10 * (94 - y)) / 27);
      box(a - b + sin(y + t * 2) * 3, y, max(2, b * 2), 1, light);
    }
    const coast = (x, base, m) => {
      for (let i = 0; i < m; i++) {
        const f = i / m;
        box(x + i, base + 10 * sin(f * 3) + 2 * cos(f * 8), 1, 42, black);
      }
    };
    function tree(x, y, height) {
      box(x - 1, y - height, 2, height, black);
      for (let j = 2; j < height * 0.81; j++) {
        const d = floor(j * 0.22 + 2 * sin(j * 0.66));
        box(x - d, y - height + j, d * 2 + 1, 1, black);
      }
    }
    function house(x, y, r) {
      box(x - 13 * r, y - 12 * r, 26 * r, 13 * r, black);
      for (let j = -18; j <= 18; j++) {
        const u = Math.abs(j) / 18;
        const up = round((12 + 13 * u * u * u) * r),
          down = round((7 + 18 * u * u * u * u) * r);
        box(x + j * r, y - up, r, up - down + 2, black);
      }
      for (let i = -2; i <= 2; i++) box(x + i * 4 * r, y - 7 * r, r * 2, r * 2, gold);
      for (let j = -2; j <= 2; j++) box(x + 5 * j * r, y, 2 * r, 6 * r, black);
    }
    const land = round(w * 0.38);
    for (let x = 0; x < land; x++) box(x, 68 + (x / land) ** 3 * 24 + sin(x / 16) * 2, 1, 35, black);
    const home = round(w * 0.16);
    house(home, 66, w > 420 ? 2 : 1);
    if (w >= 355) house(home + 45, 69, 1);
    tree(6, 73, 42);
    tree(15, 73, 27);
    tree(home - (w > 420 ? 38 : 21), 72, w > 330 ? 35 : 23);
    tree(land - 18, 84, 28);
    for (let x = 0; x < w * 0.23; x++)
      box(w - 1 - x, 68 + (x / (w * 0.23)) ** 2 * 26 + cos(x / 5), 1, 27, black);
    tree(w - 15, 73, 48);
    tree(w - 32, 80, 29);
    tree(w - 4, 72, 23);
    const boat = w * 0.52 + sin(t * 0.14) * w * 0.041;
    box(boat - 7, 79, 16, 1, black);
    box(boat - 5, 80, 12, 1, black);
    box(boat - 1, 72, 1, 7, black);
    for (let j = 1; j <= 5; j++) box(boat, 72 + j, j, 1, sun);
    for (let j = 0; j < 4; j++) {
      const x = w * (0.42 + 0.064 * j) + cos(t * 0.2 + j * 0.34) * 10,
        y = 14 + (j % 2) * 9 + sin(t * 0.63 + j) * 3;
      box(x - 1, y, 3, 1, black);
      for (const d of [-1, 1]) box(x + d * 2 - 1, y + round(sin(t * 3 + j)), 2, 1, black);
    }
  };
  drawLoop(scene, landscape, 16);
})();

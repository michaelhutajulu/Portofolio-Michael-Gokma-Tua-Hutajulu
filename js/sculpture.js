// Canvas instruments. All the characters, pixels and geometric surfaces are drawn locally.
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s),
    root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const motion = () => !reduced.matches && !root.classList.contains('paused');
  const tr = (english, indo) => (root.lang === 'id' ? indo : english);
  const crt = $('#crt'),
    arcade = $('#arcade'),
    screen = $('#labCanvas'),
    actions = $('#labActions'),
    help = $('#labHelp');
  const main = crt.getContext('2d'),
    lab = screen.getContext('2d');
  if (!main || !lab) {
    root.setAttribute('data-simple', '');
    for (const b of [$('#invite'), $('#station')]) {
      b.onclick = () => $('#quick').click();
      b.setAttribute(
        'aria-label',
        (b.textContent.trim() && b.id === 'invite' ? b.textContent.trim() + ' ' : '') +
          tr('Quick search', 'Pencarian cepat'),
      );
    }
    return;
  }
  $('.noPixel').hidden = true;
  const pixel = document.createElement('canvas');
  pixel.width = 192;
  pixel.height = 120;
  const p = pixel.getContext('2d'),
    orange = '#ff7029',
    bright = '#ffa349',
    ivory = '#ffedc7',
    warm = '#ffc26a',
    shadow = '#b53516',
    night = '#211d20';
  const { sin, cos, PI, min, max, floor, round } = Math;
  function rect(x, y, w, h, c) {
    p.fillStyle = c;
    p.fillRect(round(x), round(y), w, h);
  }
  const alphabet = {
    A: '0e11111f111111',
    B: '1e11111e11111e',
    C: '0f10101010100f',
    D: '1e11111111111e',
    E: '1f10101e10101f',
    F: '1f10101e101010',
    G: '0f10101311110f',
    H: '1111111f111111',
    I: '1f04040404041f',
    J: '0f02020202120c',
    K: '11121418141211',
    L: '1010101010101f',
    M: '111b1515111111',
    N: '11191513111111',
    O: '0e11111111110e',
    P: '1e11111e101010',
    Q: '0e11111115120d',
    R: '1e11111e141211',
    S: '0f10100e01011e',
    T: '1f040404040404',
    U: '1111111111110e',
    V: '11111111110a04',
    W: '1111111515150a',
    X: '11110a040a1111',
    Y: '11110a04040404',
    Z: '1f01020408101f',
    '!': '04040404040004',
    ',': '00000000000408',
    '?': '0e110102040004',
    0: '0e11131519110e',
    1: '040c040404040e',
    2: '0e11010204081f',
    3: '1e01010e01011e',
    4: '02060a121f0202',
    5: '1f10101e01011e',
    6: '0e10101e11110e',
    7: '1f010204080808',
    8: '0e11110e11110e',
    9: '0e11110f01010e',
    '-': '0000001f000000',
  };
  function text(str, cx, y, size, c) {
    let start = round(cx - ((str.length * 6 - 1) * size) / 2);
    for (const ch of str) {
      const rows = alphabet[ch];
      if (rows)
        for (let j = 0; j < 7; j++) {
          let row = parseInt(rows.slice(j * 2, j * 2 + 2), 16);
          for (let i = 0; i < 5; i++)
            if (row & (16 >> i)) rect(start + i * size, y + j * size, size, size, c);
        }
      start += size * 6;
    }
  }
  function spark(x, y, size, c) {
    rect(x - size, y, 2 * size + 1, 1, c);
    rect(x, y - size, 1, 2 * size + 1, c);
    if (size > 2) rect(x - 1, y - 1, 3, 3, c);
  }
  function robot(cx, cy, t, gaze, wave) {
    const x = round(cx),
      y = round(cy);
    // Orange shells, articulated wrist, glass display, pixel highlights.
    const box = (a, b, w, h, col) => rect(x + a * 2, y + b * 2, w * 2, h * 2, col);
    const shell = (a, b, w, h, r, col) => {
      box(a + r, b, w - 2 * r, h, col);
      box(a, b + r, w, h - 2 * r, col);
      if (r >= 2) box(a + 1, b + 1, w - 2, h - 2, col);
    };
    const blink = t % 4.35 > 4.18,
      bob = round(sin(t * 3));
    box(-1, -15, 2, 5, ivory);
    shell(-2, -17, 4, 4, 1, orange);
    box(-1, -17, 2, 1, bright);
    // feet and the little body
    shell(-7, 9, 5, 4, 1, orange);
    shell(2, 9, 5, 4, 1, orange);
    box(-6, 10, 4, 1, bright);
    box(3, 10, 3, 1, bright);
    shell(-8, 2, 16, 9, 2, shadow);
    shell(-7, 2, 14, 8, 1, ivory);
    box(-6, 4, 12, 2, '#ecac6e');
    box(-3, 6, 6, 3, night);
    box(-2, 7, 1, 1, orange);
    box(0, 7, 2, 1, orange);
    box(-10, 5, 3, 2, ivory);
    shell(-12, 6 + bob, 4, 5, 1, orange);
    box(-12, 7 + bob, 1, 2, bright);
    box(7, 5, 5, 2, ivory);
    box(11, 4, 3, 2, ivory);
    box(13, 2, 2, 3, ivory);
    const hand = wave ? round(sin(t * 6.3) * 1.6) : 0;
    shell(12 + hand, -2, 5, 5, 1, orange);
    box(13 + hand, -3, 1, 2, bright);
    box(15 + hand, -3, 1, 2, bright);
    box(16 + hand, -1, 2, 2, orange);
    // head
    shell(-13, -7, 4, 7, 1, shadow);
    shell(9, -7, 4, 7, 1, shadow);
    box(-13, -6, 2, 4, bright);
    box(11, -6, 2, 4, orange);
    shell(-11, -11, 22, 16, 3, shadow);
    shell(-11, -12, 22, 16, 3, orange);
    box(-8, -12, 16, 1, bright);
    box(-9, -11, 5, 1, '#ffcd84');
    shell(-9, -9, 18, 11, 2, night);
    box(-7, -9, 14, 1, '#733827');
    for (let a of [-5, 3]) {
      if (blink) box(a, -4, 2, 1, bright);
      else {
        box(a + gaze, -6, 2, 4, ivory);
        box(a + gaze, -3, 2, 1, warm);
      }
    }
    box(-2, -3, 1, 1, ivory);
    box(1, -3, 1, 1, ivory);
    box(-1, -2, 2, 1, ivory);
    box(-7, -2, 2, 1, orange);
    box(5, -2, 2, 1, orange);
  }
  const stars = [
    [23, 23],
    [47, 40],
    [29, 67],
    [7, 54],
    [60, 13],
    [144, 26],
    [158, 55],
    [167, 69],
    [181, 37],
    [134, 70],
    [51, 74],
    [16, 86],
    [173, 88],
    [132, 13],
    [33, 48],
    [155, 12],
  ];
  function space(t) {
    stars.forEach(([x, y], i) => {
      p.globalAlpha = 0.75 + sin(i * 8 + t * 2.8) * 0.24;
      spark(
        x,
        y + (i % 3 === 1 ? round(1.5 * sin(i + t)) : 0),
        i % 5 === 0 ? 3 : i % 3 === 1 ? 2 : 0,
        i % 2 ? ivory : orange,
      );
    });
    p.globalAlpha = 1;
  }
  let look = 0,
    excited = false;
  function companion(t) {
    space(t);
    const y = round(sin(t * 2.8) * 2);
    robot(95, 50 + y, t, look, true);
    if (excited) {
      spark(131, 34, 4, ivory);
      spark(139, 41, 2, orange);
    }
    const words = tr('HELLO, WORLD!', 'HALO, DUNIA!');
    text(words, 95, 89, 2, bright);
    if (t % 1.26 < 0.84) rect(round(95 + words.length * 6 + 2), 101, 6, 2, orange);
  }
  function pixels(ctx, t, draw) {
    p.clearRect(0, 0, 192, 120);
    draw(t);
    const w = ctx.canvas.width,
      h = ctx.canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.imageSmoothingEnabled = false;
    ctx.shadowColor = 'rgba(255,102,23,.64)';
    ctx.shadowBlur = w * 0.013;
    ctx.drawImage(pixel, 0, 0, w, h);
    ctx.shadowBlur = 0;
  }
  // A torus projected into the curved display, with lighting varying by depth.
  let spinX = 0.46,
    spinY = -0.2,
    pressed = null,
    style = 0,
    rotating = false;
  function orbit(t) {
    const w = screen.width,
      h = screen.height;
    lab.clearRect(0, 0, w, h);
    const a = spinX + sin(t * 0.72) * 0.28,
      b = spinY + t * 0.54;
    const sa = sin(a),
      ca = cos(a),
      sb = sin(b),
      cb = cos(b);
    function point(i, j) {
      const u = (i * 2 * PI) / 56,
        v = (j * 2 * PI) / 24;
      const bump = style === 0 ? 1 : 1 + 0.17 * cos(3 * u + 2 * t);
      const radius = bump + 0.4 * cos(v);
      let x = radius * cos(u),
        y = radius * sin(u),
        z = 0.4 * sin(v) + (style ? 0.5 * sin(3 * u) : 0);
      const rx = x * cb + z * sb,
        rz = z * cb - x * sb,
        ry = y * ca - rz * sa,
        d = y * sa + rz * ca,
        k = ((style ? 103 : 117) * 5) / (5 - d);
      return [w / 2 + k * rx, h / 2 + k * ry, d];
    }
    const rows = Array.from({ length: 56 }, (_, i) => Array.from({ length: 24 }, (_, j) => point(i, j)));
    const mesh = [];
    for (let i = 0; i < 56; i++)
      for (let j = 0; j < 24; j++) {
        const r = rows[i],
          next = rows[(i + 1) % 56],
          k = (j + 1) % 24;
        mesh.push([r[j], next[j], next[k], r[k]]);
      }
    mesh.sort((u, v) => u[0][2] - v[0][2]);
    lab.lineWidth = 1.65;
    for (const [a, b, c, d] of mesh) {
      const f = max(0, min(1, 0.54 + a[2] * 0.34));
      lab.beginPath();
      lab.moveTo(a[0], a[1]);
      lab.lineTo(b[0], b[1]);
      lab.lineTo(c[0], c[1]);
      lab.lineTo(d[0], d[1]);
      lab.closePath();
      lab.fillStyle = 'rgb(32,22,19)';
      lab.fill();
      lab.strokeStyle = `rgb(${round(113 + 142 * f)},${round(54 + 117 * f)},${round(11 + 77 * f)})`;
      lab.stroke();
    }
  }
  // Star catch. One round lasts 25 seconds, and never starts automatically.
  let play = 'idle',
    caught = 0,
    elapsed = 0,
    spawn = 0,
    player = 96,
    goal = 96,
    drops = [],
    keys = new Set(),
    best = 0,
    seq = 0;
  try {
    best = Number(localStorage.getItem('folio-stars')) || 0;
  } catch {}
  function tickGame(dt) {
    elapsed += dt;
    spawn -= dt;
    if (elapsed >= 25) {
      play = 'end';
      best = max(best, caught);
      try {
        localStorage.setItem('folio-stars', String(best));
      } catch {}
      showGameControls(actions.contains(document.activeElement));
      $('#labStatus').textContent = tr('Stars caught ', 'Bintang terkumpul ') + caught;
      return;
    }
    const dx = Number(keys.has('ArrowRight')) - Number(keys.has('ArrowLeft'));
    if (dx) goal = player + dx * dt * 105;
    goal = max(13, min(179, goal));
    player += Math.sign(goal - player) * min(Math.abs(goal - player), dt * 140);
    if (spawn <= 0) {
      seq++;
      drops.push({ x: 15 + ((seq * 47 + floor(Math.random() * 35)) % 161), y: 1 });
      spawn = 0.86 - elapsed * 0.014;
    }
    drops = drops.filter((o) => {
      o.y += dt * (39 + elapsed * 1.37);
      if (o.y >= 87 && o.y <= 104 && Math.abs(o.x - player) < 12) {
        caught++;
        return false;
      }
      return o.y < 122;
    });
  }
  function game() {
    if (play === 'idle' || play === 'end') {
      space(0);
      text(
        play === 'idle' ? tr('STAR CATCH', 'PANEN BINTANG') : tr('SCORE ', 'SKOR ') + caught,
        96,
        35,
        2,
        bright,
      );
      text(tr('BEST ', 'REKOR ') + best, 96, 65, 1, ivory);
    } else {
      text(String(Math.ceil(25 - elapsed)) + ' S', 26, 6, 1, ivory);
      text(String(caught), 165, 6, 1, bright);
      for (const o of drops) spark(o.x, o.y, 3, warm);
      if (play === 'pause') text(tr('PAUSED', 'JEDA'), 96, 50, 2, bright);
    }
    const x = round(player);
    rect(x - 11, 98, 22, 11, orange);
    rect(x - 9, 96, 18, 14, orange);
    rect(x - 8, 99, 16, 8, night);
    rect(x - 5, 101, 2, 4, ivory);
    rect(x + 3, 101, 2, 4, ivory);
    rect(x - 1, 104, 2, 1, bright);
    rect(x - 8, 110, 4, 2, ivory);
    rect(x + 4, 110, 4, 2, ivory);
  }
  let tab = 0,
    frame = 0,
    visible = true,
    stamp = 0,
    clock = 0,
    orbitTime = 0;
  function request() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(loop);
  }
  function loop(ms) {
    frame = 0;
    const active = arcade.open
      ? tab === 0
        ? rotating && !pressed
        : tab === 1
          ? play === 'running'
          : motion()
      : visible && motion() && !document.body.classList.contains('locked');
    const delta = min(0.065, (ms - stamp) / 1000);
    if (active && delta < 1 / 36) {
      request();
      return;
    }
    stamp = ms;
    if (active) clock += delta;
    if (arcade.open) {
      if (tab === 0) {
        if (active) orbitTime += delta;
        orbit(orbitTime);
      }
      if (tab === 1) {
        if (active) tickGame(delta);
        pixels(lab, clock, game);
      }
      if (tab === 2) pixels(lab, clock, companion);
    } else if (visible) pixels(main, clock, companion);
    if (active) request();
  }
  function control(name, fn, focus = false) {
    const b = document.createElement('button');
    b.className = 'pill compact';
    b.textContent = name;
    b.onclick = fn;
    actions.append(b);
    if (focus) b.focus({ preventScroll: true });
    return b;
  }
  function showGameControls(focus = false) {
    actions.replaceChildren();
    const button = control(
      play === 'running'
        ? tr('Pause', 'Jeda')
        : play === 'pause'
          ? tr('Resume', 'Lanjut')
          : play === 'idle'
            ? tr('Start', 'Mulai')
            : tr('Play again', 'Main lagi'),
      () => {
        if (play === 'running') play = 'pause';
        else {
          if (play !== 'pause') {
            caught = elapsed = spawn = seq = 0;
            player = goal = 96;
            drops = [];
          }
          play = 'running';
          stamp = performance.now();
        }
        showGameControls(true);
        request();
      },
      focus,
    );
    button.classList.add('primary');
    for (const [dir, sign] of [
      ['ArrowLeft', '←'],
      ['ArrowRight', '→'],
    ]) {
      const b = control(sign, () => {
        if (play === 'running') goal += dir === 'ArrowLeft' ? -15 : 15;
        request();
      });
      b.setAttribute(
        'aria-label',
        dir === 'ArrowLeft' ? tr('Move left', 'Ke kiri') : tr('Move right', 'Ke kanan'),
      );
      b.onpointerdown = (e) => {
        keys.add(dir);
        b.setPointerCapture(e.pointerId);
      };
      b.onlostpointercapture = () => keys.delete(dir);
    }
  }
  function channel(n) {
    tab = n;
    keys.clear();
    pressed = null;
    if (play === 'running') play = 'pause';
    actions.replaceChildren();
    document
      .querySelectorAll('[data-level]')
      .forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));
    screen.setAttribute('aria-label', document.querySelector('[data-level="' + n + '"]').textContent.trim());
    if (n === 0) {
      help.textContent = tr(
        'Drag the mesh or use the arrow keys to rotate it.',
        'Seret bentuk atau gunakan tombol panah untuk memutarnya.',
      );
      const label = () => (rotating ? tr('Pause', 'Jeda') : tr('Rotate', 'Putar'));
      const b = control(label(), () => {
        rotating = !rotating;
        b.textContent = label();
        request();
      });
      control(tr('Change shape', 'Ganti bentuk'), () => {
        style = 1 - style;
        request();
      });
      control(tr('Reset', 'Atur ulang'), () => {
        spinX = 0.46;
        spinY = -0.2;
        orbitTime = 0;
        style = 0;
        request();
      });
    } else if (n === 1) {
      help.textContent = tr(
        'Catch the falling stars in 25 seconds. Drag, tap, or use the left and right arrow keys.',
        'Tangkap bintang selama 25 detik. Geser, ketuk, atau gunakan tombol panah kiri dan kanan.',
      );
      showGameControls();
    } else {
      help.textContent = tr(
        'Move your pointer or touch the screen to get a wave.',
        'Gerakkan kursor atau sentuh layar untuk menyapa robot.',
      );
      control(tr('View projects', 'Lihat proyek'), () => {
        arcade.close();
        location.hash = 'proyek';
      });
      control(tr('Meet Michael', 'Profil Michael'), () => {
        arcade.close();
        location.hash = 'tentang';
      });
    }
    request();
  }
  const open = () => {
    if (arcade.open) return;
    rotating = motion();
    arcade.showModal();
    document.body.classList.add('locked');
    channel(0);
    $('#arcade [data-exit]').focus({ preventScroll: true });
  };
  $('#invite').onclick = $('#station').onclick = open;
  $('#arcade [data-exit]').onclick = () => arcade.close();
  arcade.addEventListener('close', () => {
    keys.clear();
    play = 'idle';
    player = goal = 96;
    pressed = null;
    look = 0;
    excited = false;
    if (!document.querySelector('dialog[open]')) document.body.classList.remove('locked');
    request();
  });
  arcade.onclick = (e) => {
    const b = e.target.closest('[data-level]');
    if (b) channel(+b.dataset.level);
    if (e.target === arcade) {
      const a = arcade.getBoundingClientRect();
      if (e.clientX < a.left || e.clientX > a.right || e.clientY < a.top || e.clientY > a.bottom)
        arcade.close();
    }
  };
  function gaze(e, el) {
    const r = el.getBoundingClientRect(),
      u = (e.clientX - r.left) / r.width;
    look = u < 0.4 ? -1 : u > 0.6 ? 1 : 0;
    excited = true;
    request();
  }
  $('#station').onpointermove = (e) => gaze(e, crt);
  function reset() {
    look = 0;
    excited = false;
    request();
  }
  $('#station').onpointerleave = screen.onpointerleave = reset;
  screen.onpointerdown = (e) => {
    pressed = [e.clientX, e.clientY];
    screen.setPointerCapture(e.pointerId);
    move(e);
  };
  screen.onlostpointercapture = () => {
    pressed = null;
    request();
  };
  function move(e) {
    if (tab === 2) {
      gaze(e, screen);
      return;
    }
    if (!pressed) return;
    if (tab === 0) {
      spinX += (e.clientY - pressed[1]) * 0.012;
      spinY += (e.clientX - pressed[0]) * 0.012;
      pressed = [e.clientX, e.clientY];
    }
    if (tab === 1 && play === 'running') {
      const r = screen.getBoundingClientRect();
      goal = ((e.clientX - r.left) * 192) / r.width;
    }
    request();
  }
  screen.onpointermove = move;
  arcade.onkeydown = (e) => {
    if (!e.key.startsWith('Arrow') || tab === 2) return;
    e.preventDefault();
    if (tab === 1) {
      keys.add(e.key);
      if (!e.repeat) goal += e.key === 'ArrowLeft' ? -10 : e.key === 'ArrowRight' ? 10 : 0;
    } else {
      spinY += e.key === 'ArrowLeft' ? -0.18 : e.key === 'ArrowRight' ? 0.18 : 0;
      spinX += e.key === 'ArrowUp' ? -0.18 : e.key === 'ArrowDown' ? 0.18 : 0;
    }
    request();
  };
  window.addEventListener('keyup', (e) => keys.delete(e.key));
  function suspend() {
    keys.clear();
    if (play === 'running') {
      play = 'pause';
      showGameControls();
    }
    request();
  }
  window.addEventListener('blur', suspend);
  document.addEventListener('visibilitychange', () => (document.hidden ? suspend() : request()));
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) request();
  }).observe(crt);
  for (const el of [root, document.body])
    new MutationObserver(request).observe(el, { attributeFilter: ['class', 'lang'] });
  reduced.addEventListener('change', request);
  pixels(main, 0, companion);
  request();
})();

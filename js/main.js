(() => {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const root = document.documentElement;
  const projects = window.PROJECTS;
  const study = $('#study'),
    viewer = $('#viewer');
  const git = 'https://github.com/michaelhutajulu';
  const email = 'mchlhutajulu@gmail.com';
  const baseFile = 'documents/Michael_Gokma_Tua_Hutajulu_';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let id = root.lang === 'id',
    filter = 'all';
  const t = (en, bahasa) => (id ? bahasa : en);
  const l = (pair) => pair[Number(id)];
  const remember = (key, value) => {
    try {
      localStorage.setItem('folio-' + key, value);
    } catch {}
  };
  const paths = {
    orbit: 'M21 12a9 9 0 1 1-9-9M16 3h5v5M12 12l9-9M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
    bot: 'M4 6h16v13H4zM12 3v3M2 10v5M22 10v5M8 11v2M16 11v2M10 16h4',
    game: 'M7 6h10c3 0 5 9 5 12 0 3-4 2-6-2H8c-2 4-6 5-6 2C2 15 4 6 7 6M6 11h4M8 9v4M15 12h.3M18 10h.3',
    enter: 'M3 10V4h6M15 4h6v6M21 14v6h-6M9 20H3v-6',
    flow: 'M3 3h7v7H3zM14 14h7v7h-7zM14 3h7v7h-7zM6.5 10v7.5H14',
    hand: 'M8 12V5a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v6c0 5-3 8-7 8-3 0-5-1-7-4l-3-5c-1-2 .8-3 2.2-1.8L8 14V9',
    check: 'M4 12l5 5L20 6',
    reset: 'M3 11a9 9 0 1 1 3 8M3 5v6h6',
    minus: 'M5 12h14',
    plus: 'M5 12h14M12 5v14',
    case: 'M3 7h18v13H3zM8 7V4h8v3M3 12h18M11 11h2v3h-2z',
    list: 'M4 6h1 M9 6h12 M4 12h1 M9 12h12 M4 18h1 M9 18h12',
    grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    prev: 'M20 12H4m7 7-7-7 7-7',
    next: 'M4 12h16m-7 7 7-7-7-7',
    pause: 'M8 5v14m8-14v14',
    play: 'M6 3v18l14-9z',
    expand: 'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
    ne: 'M5 19 19 5M6 5h13v13',
    down: 'M12 3v18m-7-7 7 7 7-7',
    up: 'M12 21V3m-7 7 7-7 7 7',
    menu: 'M3 7h18M3 16h18',
    close: 'M5 5l14 14M5 19 19 5',
    copy: 'M8 8h13v13H8zM4 16H3V3h13v1',
    pin: 'M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    mail: 'M2 5h20v14H2z M2 6l10 7 10-7',
    download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
    search: 'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM16 16l5 5',
    sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20m-16 0 1.5-1.5m13-13L20 4',
    moon: 'M20.9 14.5A9.3 9.3 0 0 1 9.4 3 9.25 9.25 0 1 0 20.9 14.5Z',
    github:
      'M9 21.7c-4 1.2-4-2.1-5.7-2.6M15.7 22v-3.5a3.1 3.1 0 0 0-.9-2.5c3.2-.36 6.5-1.6 6.5-7a5.5 5.5 0 0 0-1.48-3.8 5.2 5.2 0 0 0-.15-3.7s-1.17-.4-3.94 1.44a13 13 0 0 0-7.5 0C5.5 1.1 4.3 1.5 4.3 1.5a5.2 5.2 0 0 0-.15 3.7A5.5 5.5 0 0 0 2.7 9c0 5.4 3.3 6.64 6.5 7a3.2 3.2 0 0 0-.9 2.45V22',
    linkedin: 'M4 9v11M4 4v.15M9.5 20V9m0 5c0-6.5 10.5-7.4 10.5-.5V20',
  };
  const svg = (name) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="${name === 'linkedin' ? 3.4 : 1.7}" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[name]}"/></svg>`;
  const icon = (name) => `<i data-icon="${name}">${svg(name)}</i>`;
  const link = (url, label) =>
    `<a class="link" href="${url}" target="_blank" rel="noopener">${label}${icon('ne')}</a>`;
  const label = (node, text) => {
    node.setAttribute('aria-label', text);
    node.title = text;
  };
  all('[data-icon]').forEach((i) => (i.innerHTML = svg(i.dataset.icon)));
  all('[data-id]').forEach((n) => (n.dataset.en = n.textContent));
  const menu = (open) => {
    $('#navMenu').classList.toggle('open', open);
    $('#menu').setAttribute('aria-expanded', String(open));
    $('#menu').innerHTML = icon(open ? 'close' : 'menu');
  };
  $('#menu').onclick = () => {
    const opening = !$('#navMenu').classList.contains('open');
    menu(opening);
    if (opening) $('#navMenu a').focus({ preventScroll: true });
  };
  document.addEventListener('click', (e) => {
    if (!e.composedPath().includes($('#menu')) && $('#navMenu').classList.contains('open')) menu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $('#navMenu').classList.contains('open')) {
      menu(false);
      $('#menu').focus();
    }
  });
  document.addEventListener('focusin', (e) => {
    if (!e.target.closest('header') && $('#navMenu').classList.contains('open')) menu(false);
  });
  matchMedia('(max-width:1000px)').addEventListener('change', () => menu(false));
  function paintTheme() {
    const dark = root.dataset.theme === 'dark';
    $('#theme').innerHTML = icon(dark ? 'sun' : 'moon');
    label($('#theme'), dark ? t('Light mode', 'Mode terang') : t('Dark mode', 'Mode gelap'));
    $('meta[name="theme-color"]').content = dark ? '#171817' : '#f8f7f2';
  }
  $('#theme').onclick = (e) => {
    const flip = () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      remember('v6-theme', root.dataset.theme);
      paintTheme();
    };
    if (!document.startViewTransition || !animateOK()) {
      flip();
      return;
    }
    const r = $('#theme').getBoundingClientRect();
    const x = e.clientX || r.x + r.width / 2,
      y = e.clientY || r.y + r.height / 2;
    const radius = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)));
    const transition = document.startViewTransition(flip);
    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              'circle(0px at ' + x + 'px ' + y + 'px)',
              'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)',
            ],
          },
          {
            duration: 640,
            easing: 'cubic-bezier(.23,.72,.2,1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      })
      .catch(() => {});
  };
  const digits = (n) => String(n).padStart(2, '0');
  const categories = {
    all: ['All', 'Semua'],
    mobile: ['Mobile', 'Mobile'],
    backend: ['Backend', 'Backend'],
    web: ['Web', 'Web'],
    data: ['Data', 'Data'],
    team: ['Team', 'Tim'],
  };
  // One shared state for the list, gallery and shortcuts. "All" always restores every result.
  const search = $('#search'),
    catalogRoot = $('#catalog');
  let layout = 'list';
  try {
    if (localStorage.getItem('folio-layout') === 'grid') layout = 'grid';
  } catch {}
  const termList = (v) => v.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const projectMatches = (p, query) => {
    const data = [p.name, ...p.type, ...p.intro, ...p.role, ...p.stack, ...p.tags].join(' ').toLowerCase();
    return query.every((q) => (q === 'go' ? p.stack.some((s) => s.startsWith('Go')) : data.includes(q)));
  };
  const animateOK = () => !motion.matches && !root.classList.contains('paused');
  function preview(p) {
    if (featured.includes(p)) return illustration(p);
    return `<span class="thumb ${p.id}" aria-hidden="true"><img loading="lazy" alt="" src="images/${p.img}"></span>`;
  }
  function catalog() {
    const query = termList(search.value);
    const entries = projects.filter(
      (p) => (filter === 'all' || p.tags.includes(filter)) && projectMatches(p, query),
    );
    $('#showEverything').hidden = !query.length && filter === 'all';
    $('#results').textContent =
      entries.length + t(' of ', ' dari ') + projects.length + t(' projects', ' proyek');
    $('button[data-clear="search"]').hidden = !search.value;
    catalogRoot.className = layout;
    catalogRoot.innerHTML =
      entries
        .map(
          (
            p,
            i,
          ) => `<a class="row item" style="--order:${Math.min(i, 6)}" href="#project/${p.id}" data-case="${p.id}">
   <span class="meta">${digits(projects.indexOf(p) + 1)}</span>
   <strong>${p.name}</strong><span class="kind">${l(p.type)}</span>
   <span class="meta tech">${p.stack.slice(0, 3).join(' · ')}</span>${icon('ne')}
   ${layout === 'grid' ? preview(p) : ''}</a>`,
        )
        .join('') ||
      `<div class="empty"><p>${t('No projects match this search.', 'Tidak ada proyek yang cocok.')}</p><button class="pill" id="reset">${t('Show all projects', 'Lihat semua proyek')}</button></div>`;
    all('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(filter === b.dataset.filter)));
    all('[data-layout]').forEach((b) => b.setAttribute('aria-pressed', String(layout === b.dataset.layout)));
  }

  // Keep previews away from the active row so its title, stack and link stay visible.
  const mediaHover = matchMedia('(pointer:fine) and (hover:hover) and (min-width: 1001px)');
  const peek = document.createElement('div');
  peek.className = 'peek grid';
  peek.setAttribute('aria-hidden', 'true');
  document.body.append(peek);
  let pending = 0,
    focusedRow = null;
  const hidePeek = () => {
    clearTimeout(pending);
    focusedRow = null;
    peek.classList.remove('present');
  };
  catalogRoot.addEventListener('pointerover', (e) => {
    const row = e.target.closest('.list .row');
    if (!mediaHover.matches || !animateOK() || !row || row === focusedRow || e.pointerType !== 'mouse')
      return;
    hidePeek();
    focusedRow = row;
    pending = setTimeout(() => {
      if (!row.isConnected || !row.matches(':hover')) return;
      const p = projects.find((v) => v.id === row.dataset.case);
      const box = row.getBoundingClientRect();
      peek.innerHTML = `<div class="item">${preview(p)}</div>`;
      const top = box.top > 330 ? box.top - peek.offsetHeight - 11 : box.bottom + 11;
      peek.style.top = top + 'px';
      peek.style.left = Math.min(innerWidth - 350, box.right - 373) + 'px';
      peek.classList.add('present');
    }, 185);
  });
  catalogRoot.addEventListener('pointerleave', hidePeek);
  window.addEventListener('scroll', hidePeek, { passive: true });
  window.addEventListener('resize', hidePeek);
  document.addEventListener('pointerdown', hidePeek);
  document.addEventListener('keydown', hidePeek);
  document.addEventListener('visibilitychange', hidePeek);

  // Local pointer feedback never changes the clickable region.
  for (const button of all('.opening .actions .pill,.bar-tools .pill')) {
    button.addEventListener('pointermove', (e) => {
      if (!mediaHover.matches || !animateOK()) return;
      const box = button.getBoundingClientRect();
      button.style.setProperty('--mx', ((e.clientX - box.left) / box.width) * 100 + '%');
      button.style.setProperty('--my', ((e.clientY - box.top) / box.height) * 100 + '%');
    });
  }
  const focusArea = $('.profilePortrait');
  focusArea.addEventListener('pointermove', (e) => {
    if (!mediaHover.matches || !animateOK()) return;
    const box = focusArea.getBoundingClientRect();
    focusArea.style.setProperty('--pos', ((e.clientX - box.left) / box.width - 0.5) * 12 + 'px');
  });
  focusArea.addEventListener('pointerleave', () => focusArea.style.setProperty('--pos', '0px'));

  search.oninput = catalog;
  $('#showEverything').onclick = () => {
    const allButton = $('[data-filter=all]');
    allButton.click();
    allButton.focus({ preventScroll: true });
  };
  $('#layouts').onclick = (e) => {
    const btn = e.target.closest('[data-layout]');
    if (!btn || layout === btn.dataset.layout) return;
    layout = btn.dataset.layout;
    remember('layout', layout);
    catalog();
  };
  $('#filters').onclick = (e) => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    filter = b.dataset.filter;
    if (filter === 'all') search.value = '';
    catalog();
  };
  $('#catalog').onclick = (e) => {
    if (e.target.id !== 'reset') return;
    search.value = '';
    filter = 'all';
    catalog();
    search.focus();
  };
  all('[data-clear]').forEach(
    (b) =>
      (b.onclick = () => {
        const input = document.getElementById(b.dataset.clear);
        input.value = '';
        input.dispatchEvent(new Event('input'));
        input.focus({ preventScroll: true });
      }),
  );

  // The project deck is fully manual so people can read at their own pace.
  const featured = projects.slice(0, 4);
  let index = 0;
  const stack = (p) => `<span class="tags">${p.stack.map((s) => `<span>${s}</span>`).join('')}</span>`;
  function illustration(p) {
    const chart = [33, 62, 47, 72, 58, 92, 84]
      .map((n, i) => `<span style="--delay:${i * 46}ms;height:${n}%"></span>`)
      .join('');
    const days = Array.from({ length: 21 }, (_, i) => `<span>${i + 1}</span>`).join('');
    const designs = {
      tingmo: `<span class="screen phone"><img src="images/tingmo.png" alt="TingMo"></span><span class="notify">✓ &nbsp; ${t('Request approved', 'Pengajuan disetujui')}</span>`,
      hkbp: `<span class="screen report"><span class="strip">● ● ●</span><b>HKBP</b><small>${t('Monthly income', 'Pendapatan bulanan')}</small><strong>Rp 4.000.000</strong><span class="bars">${chart}</span><small>Huria 45% &nbsp; / &nbsp; Pusat 55%</small></span>`,
      catatuangku: `<span class="screen phone wallet"><b>CatatUangKu</b><span class="bank"><small>${t('Balance', 'Saldo')}</small>Rp 1.250.000</span><b>${t('Transactions', 'Transaksi')}</b><span class="transaction">${icon('ne')}  ${t('Groceries', 'Belanja')} <b>– 250.000</b></span><span class="transaction">${icon('down')}  ${t('Income', 'Masuk')} <b>+ 1.500.000</b></span></span><span class="notify">+ Rp 1.500.000</span>`,
      lajura: `<span class="screen rental"><b>LAJURA</b><small>${t('Choose a rental period', 'Pilih periode sewa')}</small><span class="calendar">${days}</span><span class="checkout">3 ${t('days', 'hari')} &nbsp; · &nbsp; Rp 900.000</span></span>`,
    };
    return `<span class="scene ${p.id}" aria-hidden="true"><span class="graphic"></span>${designs[p.id]}${p.img ? '' : `<span class="exampleTag">${t('Illustration', 'Ilustrasi')}</span>`}</span>`;
  }

  // Published project descriptions remain separate from these illustrative interactions.
  const stories = {
    tingmo: [
      ['When can the next person borrow it?', 'Kapan barang bisa dipinjam lagi?'],
      [
        'For a village in North Sumatra, I helped connect residents and staff in one app. Try returning a borrowed item and see when it becomes available again.',
        'Saya ikut membangun layanan untuk warga dan petugas desa Tinggir Ni Pasir. Coba kembalikan barang dan perhatikan kapan stoknya tersedia lagi.',
      ],
    ],
    hkbp: [
      ['Where does each rupiah go?', 'Ke mana setiap rupiah dialokasikan?'],
      [
        'I led the team connecting weekly entries with monthly reports. Move the slider to see how a regular contribution is split between Huria and Pusat.',
        'Saya memimpin tim yang menghubungkan catatan mingguan dengan laporan bulanan. Geser nilai penerimaan biasa untuk melihat bagian Huria dan Pusat.',
      ],
    ],
    catatuangku: [
      ['What if the signal drops?', 'Bagaimana kalau sinyal hilang?'],
      [
        'I built an Android ledger that keeps transactions on the phone. Record a purchase here to see the balance change without a network request.',
        'Saya membuat aplikasi Android yang menyimpan transaksi di ponsel. Coba catat belanja untuk melihat saldo berubah tanpa menghubungi server.',
      ],
    ],
    lajura: [
      ['One booking across two screens.', 'Satu pesanan di dua layar.'],
      [
        'I connected the web and Android clients to a shared rental service. Change the rental period to compare both totals at the same daily rate.',
        'Saya menghubungkan aplikasi web dan Android ke layanan pemesanan yang sama. Ubah lama sewa untuk membandingkan total di kedua layar dengan tarif harian yang sama.',
      ],
    ],
  };
  function interactive(p) {
    const el = $('#tryout');
    const currency = (n) => 'Rp ' + n.toLocaleString('id-ID');
    const pane = (top, body) =>
      `<div class="prototype"><div class="demoTop"><b>${p.name}</b><span>${top}</span></div>${body}</div>`;
    if (p.id === 'tingmo') {
      const states = [
        t('On loan', 'Dipinjam'),
        t('Awaiting review', 'Menunggu petugas'),
        t('Available', 'Tersedia'),
      ];
      const actions = [
        t('Request a return', 'Ajukan pengembalian'),
        t('Confirm as staff', 'Konfirmasi sebagai petugas'),
        t('Try again', 'Ulangi'),
      ];
      let step = 0;
      el.innerHTML = pane(
        t('Village inventory', 'Inventaris desa'),
        `<div class="loanRow"><span>${icon('case')}</span><div><small>${t('Equipment', 'Peralatan')}</small><strong>${t('Projector', 'Proyektor')}</strong></div></div>
     <div class="track">${states.map((_, i) => `<span>0${i + 1}</span>`).join('')}</div>
     <div class="readout" role="status"><strong></strong><small></small></div>
     <button class="doDemo"></button>`,
      );
      const action = el.querySelector('button');
      function display() {
        el.querySelectorAll('.track span').forEach((node, i) => node.classList.toggle('done', i <= step));
        el.querySelector('.readout strong').textContent = states[step];
        el.querySelector('.readout small').textContent = t('Stock', 'Stok') + ' 0' + Number(step === 2);
        action.innerHTML = actions[step] + icon(step === 2 ? 'reset' : step ? 'check' : 'next');
      }
      action.onclick = () => {
        step = (step + 1) % 3;
        display();
      };
      display();
    } else if (p.id === 'hkbp') {
      el.innerHTML = pane(
        t('Monthly allocation', 'Alokasi bulanan'),
        `<label for="donation">${t('Regular income', 'Penerimaan biasa')}</label><output for="donation" class="value"></output><input id="donation" type="range" min="1" max="20" value="8" step="1">
     <div class="splitBar"><i></i><i></i></div><div class="twins"><div><small>Huria · 45%</small><b></b></div><div><small>Pusat · 55%</small><b></b></div></div>`,
      );
      const input = $('#donation');
      input.oninput = () => {
        const v = Number(input.value) * 500000;
        el.querySelector('output').textContent = currency(v);
        input.setAttribute('aria-valuetext', currency(v));
        el.querySelectorAll('.twins b').forEach(
          (b, i) => (b.textContent = currency((v * (i ? 55 : 45)) / 100)),
        );
        el.querySelector('.splitBar').style.width = 35 + Number(input.value) * 3.25 + '%';
      };
      input.oninput();
    } else if (p.id === 'catatuangku') {
      let entries = 0;
      el.innerHTML = pane(
        t('Offline mode', 'Mode luring'),
        `<div class="cash">
     <small>${t('Balance', 'Saldo')}</small><output class="value"></output>
     </div><div class="readout"><span>${t('Lunch', 'Makan siang')} <small></small></span><strong>−Rp 25.000</strong></div><div class="spend"><button class="doDemo">${t('Add expense', 'Catat pengeluaran')}${icon('plus')}</button><button class="round" aria-label="${t('Reset', 'Ulangi')}">${icon('reset')}</button></div>`,
      );
      const add = el.querySelector('.doDemo');
      function record(n) {
        entries = n;
        add.disabled = entries >= 50;
        el.querySelector('.readout small').textContent = '× ' + n;
        const out = el.querySelector('output');
        out.textContent = currency(1250000 - n * 25000);
        if (animateOK())
          out.animate([{ transform: 'translateY(5px)', opacity: 0.45 }, {}], { duration: 300 });
      }
      add.onclick = () => record(entries + 1);
      el.querySelector('.round').onclick = () => record(0);
      record(0);
    } else if (p.id === 'lajura') {
      let days = 3;
      el.innerHTML = pane(
        t('Car rental', 'Sewa mobil'),
        `<small>Rp 300.000 / ${t('day', 'hari')}</small>
     <div class="stepper"><button class="round" aria-label="${t('Remove a day', 'Kurangi satu hari')}">${icon('minus')}</button><output></output><button class="round" aria-label="${t('Add a day', 'Tambah satu hari')}">${icon('plus')}</button></div>
     <div class="week">${Array.from({ length: 7 }, (_, i) => `<span>0${i + 1}</span>`).join('')}</div>
     <div class="twins" role="status"><div><small>Web</small><b></b></div><div><small>Android</small><b></b></div></div>`,
      );
      const [less, more] = el.querySelectorAll('button');
      function display() {
        el.querySelector('output').textContent = days + ' ' + t(days === 1 ? 'day' : 'days', 'hari');
        less.disabled = days <= 1;
        more.disabled = days >= 7;
        el.querySelectorAll('.week span').forEach((s, i) => s.classList.toggle('chosen', i < days));
        el.querySelectorAll('.twins b').forEach((b) => (b.textContent = currency(days * 300000)));
      }
      less.onclick = () => {
        days--;
        display();
      };
      more.onclick = () => {
        days++;
        display();
      };
      display();
    }
  }
  // Each diagram describes the same scenario as the adjacent sample. No requests or user data.
  function getFlow(key) {
    return {
      tingmo: [
        [
          t('Resident', 'Warga'),
          'Flutter',
          t(
            'A resident requests a return. If the request fails to send, the projector stays on loan.',
            'Warga mengajukan pengembalian. Jika pengiriman gagal, proyektor tetap berstatus dipinjam.',
          ),
        ],
        [
          t('Review', 'Tinjauan'),
          'Go / Gin · PostgreSQL',
          t(
            'The service records the request for review. The projector is still unavailable to other residents.',
            'Layanan mencatat permintaan untuk diperiksa. Warga lain belum bisa meminjam proyektor.',
          ),
        ],
        [
          t('Stock', 'Stok'),
          'Laravel',
          t(
            'An officer checks the equipment and approves the return. The projector is available to borrow again.',
            'Petugas memeriksa kondisi barang dan menyetujui pengembalian. Proyektor siap dipinjam kembali.',
          ),
        ],
      ],
      hkbp: [
        [
          t('Weeks', 'Minggu'),
          'Huria · React',
          t(
            'A treasurer records a week of transactions with the original labels used by the congregation.',
            'Bendahara mencatat transaksi mingguan dengan nama sumber sesuai warta Huria.',
          ),
        ],
        [
          t('Mapping', 'Pemetaan'),
          'Go · MongoDB',
          t(
            'Common categories group matching entries. The original labels let a treasurer trace a total back to its source.',
            'Kategori baku menyatukan entri sejenis. Nama asli tetap tersedia untuk melacak asal setiap angka.',
          ),
        ],
        [
          t('Report', 'Laporan'),
          'Huria · Pusat HKBP',
          t(
            'For regular income of Rp 4,000,000, Huria retains Rp 1,800,000 and Pusat receives Rp 2,200,000. Expenses are separate.',
            'Dari Rp 4.000.000 penerimaan biasa, Rp 1.800.000 untuk Huria dan Rp 2.200.000 untuk Pusat. Pengeluaran dicatat terpisah.',
          ),
        ],
      ],
      catatuangku: [
        [
          t('Expense', 'Belanja'),
          'Flutter',
          t(
            'The user records lunch as a Rp 25,000 expense on an Android phone.',
            'Pengguna mencatat makan siang senilai Rp 25.000 sebagai pengeluaran di ponsel Android.',
          ),
        ],
        [
          t('Ledger', 'Catatan'),
          t('On-device storage', 'Penyimpanan lokal'),
          t(
            'The transaction stays on this device. Recording works with no signal, and there is no cross-device sync.',
            'Transaksi tersimpan di perangkat ini. Pencatatan tetap berjalan tanpa sinyal dan belum ada sinkronisasi antarperangkat.',
          ),
        ],
        [
          t('Balance', 'Saldo'),
          'Dart',
          t(
            'The balance starts at Rp 1,250,000. After one lunch it shows Rp 1,225,000 without waiting for a server.',
            'Saldo awal Rp 1.250.000. Setelah sekali makan siang, saldo menjadi Rp 1.225.000 tanpa menunggu server.',
          ),
        ],
      ],
      lajura: [
        [
          t('Dates', 'Tanggal'),
          'Web · Flutter',
          t(
            'A renter picks a car and a rental period on either screen. Both clients need to refer to the same vehicle.',
            'Penyewa memilih mobil dan lama sewa lewat salah satu layar. Kedua aplikasi harus merujuk ke mobil yang sama.',
          ),
        ],
        [
          t('Service', 'Layanan'),
          'Node.js',
          t(
            'The two clients connect to a shared booking service. The local API address can be configured separately on each client.',
            'Kedua aplikasi terhubung ke layanan pemesanan yang sama. Alamat API lokal bisa diatur terpisah di tiap aplikasi.',
          ),
        ],
        [
          t('Booking', 'Pesanan'),
          'PostgreSQL',
          t(
            'The shared database connects the car to the booking period. Three days at Rp 300,000 per day should total Rp 900,000 on both screens.',
            'Basis data mengaitkan mobil dengan periode pesanan. Tiga hari dengan tarif Rp 300.000 per hari seharusnya menghasilkan total Rp 900.000 pada kedua layar.',
          ),
        ],
      ],
    }[key];
  }
  function showSlide(position, direction = 1) {
    index = (position + featured.length) % featured.length;
    const p = featured[index],
      story = stories[p.id],
      host = $('#featured'),
      flow = getFlow(p.id);
    $('.showcase').setAttribute('aria-label', t('Selected projects', 'Proyek pilihan'));
    host.style.setProperty('--direction', direction);
    host.dataset.project = p.id;
    host.innerHTML = `<div class="story">
      <div class="narrative">
        <div class="mono"><span>${digits(index + 1)}</span>${l(p.type)}</div>
        <h3>${p.name}</h3>
        <p class="by">${l(p.role).split(' · ')[0]}</p>
        <h4>${l(story[0])}</h4><p>${l(story[1])}</p>
        ${stack(p)}
        <a class="pill primary" data-case="${p.id}" href="#project/${p.id}">${t('Read case study', 'Baca studi kasus')}${icon('ne')}</a>
      </div>
      <div class="tryframe" data-demo="${p.id}">
       <canvas class="field" aria-hidden="true"></canvas>
       <div class="switchview" role="group" aria-label="${t('Project view', 'Tampilan proyek')}">
         <button aria-pressed="true" aria-controls="tryout" data-view="demo">${icon('play')}${t('Try demo', 'Coba demo')}</button>
         <button aria-pressed="false" aria-controls="blueprint" data-view="flow">${icon('flow')}${t('System flow', 'Alur sistem')}</button>
       </div>
       <div class="workbench">
        <div id="tryout"></div>
        <div id="blueprint" hidden>
          <div class="chain">${flow.map(([name], i) => `<button data-stop="${i}" aria-pressed="${i === 0}"><span>${digits(i + 1)}</span>${name}</button>`).join('')}</div>
          <div class="explain" role="status" aria-atomic="true"><strong></strong><p></p></div>
        </div>
       </div>
       <small class="meta"></small>
     </div>
    </div>`;
    interactive(p);
    document.dispatchEvent(new CustomEvent('projectchange', { detail: index }));
    const modes = all('.switchview button'),
      nodes = all('.chain button'),
      description = $('.tryframe > .meta');
    function changeView(which) {
      modes.forEach((b, i) => b.setAttribute('aria-pressed', String(i === which)));
      $('#tryout').hidden = !!which;
      $('#blueprint').hidden = !which;
      description.textContent = which
        ? t('Select a step to follow the data', 'Pilih tahap untuk menelusuri data')
        : t('Interactive demo · Sample data', 'Demo interaktif · Data contoh');
    }
    function selectStop(i) {
      nodes.forEach((b, num) => b.setAttribute('aria-pressed', String(i === num)));
      const [, name, body] = flow[i];
      $('.explain strong').textContent = name;
      $('.explain p').textContent = body;
      if (animateOK() && !$('#blueprint').hidden)
        $('.explain').animate([{ opacity: 0.25, transform: 'translateY(8px)' }, {}], { duration: 320 });
    }
    for (const [buttons, handler] of [
      [modes, changeView],
      [nodes, selectStop],
    ]) {
      buttons.forEach((button, i) => {
        button.onclick = () => handler(i);
        button.onkeydown = (e) => {
          if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
          e.preventDefault();
          e.stopPropagation();
          const next = (i + (e.key === 'ArrowLeft' ? -1 : 1) + buttons.length) % buttons.length;
          handler(next);
          buttons[next].focus({ preventScroll: true });
        };
      });
    }
    selectStop(0);
    changeView(0);
    $('#slideNo').textContent = digits(index + 1) + ' / ' + digits(featured.length);
    $('#slideNo').setAttribute('aria-label', p.name);
    all('[data-slide]').forEach((b) =>
      b.setAttribute('aria-pressed', String(Number(b.dataset.slide) === index)),
    );
  }

  $('#deckTabs').onclick = (e) => {
    const btn = e.target.closest('[data-slide]');
    if (btn) {
      const ix = Number(btn.dataset.slide);
      if (ix !== index) showSlide(ix, ix > index ? 1 : -1);
    }
  };
  $('#prev').onclick = () => showSlide(index - 1, -1);
  $('#next').onclick = () => showSlide(index + 1);
  $('.showcase').addEventListener('keydown', (e) => {
    if (e.target.matches('input') || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const d = e.key === 'ArrowLeft' ? -1 : 1;
    e.preventDefault();
    showSlide(index + d, d);
    $('.tabs [aria-pressed=true]').focus({ preventScroll: true });
  });
  let start,
    blockClick = false;
  const stage = $('#featured');
  stage.addEventListener(
    'touchstart',
    (e) => {
      start = e.touches.length === 1 && !e.target.closest('input,button,a') ? e.touches[0] : null;
      blockClick = false;
    },
    { passive: true },
  );
  stage.addEventListener(
    'touchend',
    (e) => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX,
        dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
        blockClick = true;
        const dir = Math.sign(-dx);
        showSlide(index + dir, dir);
        setTimeout(() => (blockClick = false), 400);
      }
      start = null;
    },
    { passive: true },
  );
  stage.addEventListener(
    'click',
    (e) => {
      if (blockClick) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
  $('#seeAll').onclick = () => {
    filter = 'all';
    search.value = '';
    catalog();
  };
  function work() {
    $('#seeAll span').textContent = t(
      'View all ' + projects.length + ' projects',
      'Lihat ' + projects.length + ' proyek',
    );

    label($('[data-arrange=list]'), t('Certificate list', 'Daftar sertifikat'));
    label($('[data-arrange=grid]'), t('Certificate gallery', 'Galeri sertifikat'));
    label($('[data-layout=list]'), t('List view', 'Tampilan daftar'));
    label($('[data-layout=grid]'), t('Card view', 'Tampilan kartu'));
    label($('[data-move="-1"]'), t('Previous certificate', 'Sertifikat sebelumnya'));
    label($('[data-move="1"]'), t('Next certificate', 'Sertifikat berikutnya'));
    all('[data-clear]').forEach((b) => label(b, t('Clear search', 'Hapus pencarian')));
    label($('#quick'), t('Quick search (Ctrl / Cmd + K)', 'Pencarian cepat (Ctrl / Cmd + K)'));
    label(
      $('.avatar'),
      t('Available for internships · About Michael', 'Terbuka untuk magang · Tentang Michael'),
    );
    label(
      $('#station'),
      root.hasAttribute('data-simple')
        ? t('Quick search', 'Pencarian cepat')
        : t('Open Pixel Lab', 'Buka Pixel Lab'),
    );
    label(
      $('#invite'),
      root.hasAttribute('data-simple')
        ? t('Click me! Quick search', 'Coba klik! Pencarian cepat')
        : t('Click me! Open Pixel Lab', 'Coba klik! Buka Pixel Lab'),
    );
    label($('[data-exit]'), t('Close', 'Tutup'));
    label($('#prev'), t('Previous project', 'Proyek sebelumnya'));
    label($('#next'), t('Next project', 'Proyek selanjutnya'));
    $('#deckTabs').innerHTML = featured
      .map((p, i) => `<button data-slide="${i}"><small>${digits(i + 1)}</small>${p.name}</button>`)
      .join('');
    showSlide(index);
    $('#filters').innerHTML = Object.entries(categories)
      .map(([key, n]) => `<button data-filter="${key}">${l(n)}</button>`)
      .join('');
    search.placeholder = t('Search projects or tools', 'Cari proyek atau teknologi');
    label(search, search.placeholder);
    $('#total').textContent = projects.length;
    catalog();
  }

  // Skills strip, shortcuts, and an optional pause for ambient motion.
  const belt = $('#toolbelt');
  const copy = belt.firstElementChild.cloneNode(true);
  copy.classList.add('clone');
  copy.setAttribute('aria-hidden', 'true');
  copy.querySelectorAll('button').forEach((btn) => (btn.tabIndex = -1));
  belt.append(copy);
  function pauseLabel() {
    const paused = root.classList.contains('paused');
    label(
      $('#pause'),
      paused ? t('Resume animation', 'Lanjutkan animasi') : t('Pause animation', 'Jeda animasi'),
    );
    $('#pause').setAttribute('aria-pressed', String(paused));
    $('#pause').innerHTML = icon(paused ? 'play' : 'pause');
    label($('.terminal button'), $('.terminal button').textContent.trim());
    label($('.flutter button'), $('.flutter button').textContent.trim());
  }
  $('#pause').onclick = () => {
    root.classList.toggle('paused');
    $('.ticker').scrollLeft = 0;
    remember('motion', root.classList.contains('paused') ? 'paused' : 'auto');
    pauseLabel();
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-tool]');
    if (!b) return;
    const tool = b.dataset.tool;
    filter = tool === 'backend' ? 'backend' : 'all';
    search.value = filter === 'backend' ? '' : tool;
    catalog();
    $('#archive').scrollIntoView({ block: 'start' });
    $('#archive').focus({ preventScroll: true });
  });
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    stage.addEventListener('pointermove', (e) => {
      if (motion.matches || root.classList.contains('paused')) return;
      const r = stage.getBoundingClientRect();
      stage.style.setProperty(
        '--shine',
        Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)) + '%',
      );
      stage.style.setProperty('--rx', ((e.clientX - r.left) / r.width) * 18 - 9 + 'deg');
    });
    stage.onpointerleave = () => stage.style.setProperty('--rx', '0deg');
  }

  function background() {
    const skills = [
      ['Mobile', 'Flutter, Dart, Android, Firebase Cloud Messaging', ['tingmo', 'catatuangku', 'lajura']],
      ['Backend', 'Go, Gin, REST API, JWT, GORM, PHP, Laravel, Node.js', ['tingmo', 'lajura', 'bintang']],
      ['Web', 'React, HTML, CSS, JavaScript', ['hkbp', 'belajar', 'jadwal']],
      [
        t('Data & databases', 'Data & basis data'),
        'PostgreSQL, MySQL, MongoDB, Python, ETL',
        ['hkbp', 'tingmo'],
      ],
      [
        t('Testing & delivery', 'Pengujian & rilis'),
        'Git, GitHub, Postman, Figma, Railway, black-box testing',
        ['tingmo', 'hkbp', 'catatuangku'],
      ],
    ];
    $('#skillList').innerHTML = skills
      .map(
        ([s, tools, ids]) =>
          `<div class="skill"><h4>${s}</h4><p>${tools}</p><div class="links">${ids.map((k) => `<a data-case="${k}" href="#project/${k}">${projects.find((p) => p.id === k).name} ${icon('ne')}</a>`).join('')}</div></div>`,
      )
      .join('');
    const roles = [
      [
        t('Internship at UPP Kelas I Tanjung Uban', 'Magang di UPP Kelas I Tanjung Uban'),
        t(
          '29 Jun – 20 Aug 2026 · Kementerian Perhubungan RI',
          '29 Jun – 20 Agu 2026 · Kementerian Perhubungan RI',
        ),
        t(
          'I completed an internship at the Tanjung Uban port office. My final assessment was Sangat Baik (Very Good).',
          'Saya menyelesaikan magang di Kantor Unit Penyelenggara Pelabuhan Kelas I Tanjung Uban dengan hasil penilaian Sangat Baik.',
        ),
      ],
      [
        t('Balige Writers Festival committee', 'Panitia Balige Writers Festival'),
        t('30 Jul – 2 Aug 2026 · Balige', '30 Jul – 2 Agu 2026 · Balige'),
        t(
          'I served on the organizing committee for the 2026 edition of this literary festival.',
          'Saya menjadi panitia penyelenggara festival sastra Balige Writers Festival 2026.',
        ),
      ],
      [
        t('International contributor', 'Kontributor internasional'),
        t('13–17 May 2026 · EGYIC', '13–17 Mei 2026 · EGYIC'),
        t(
          'Edusantara Foundation recognized my contribution to the Global Youth Innovation Conference on youth and sustainability.',
          'Edusantara Foundation memberikan apresiasi atas kontribusi saya dalam Global Youth Innovation Conference bertema pemuda dan keberlanjutan.',
        ),
      ],
      [
        t('Informatics teacher', 'Pengajar informatika'),
        t('Extracurricular program', 'Ekstrakurikuler'),
        t(
          'I taught 34 beginners to break problems into steps, use logic and explain how they reached an answer.',
          'Saya mengajar 34 siswa pemula untuk mengurai masalah menjadi beberapa langkah, menggunakan logika, dan menjelaskan proses menemukan jawaban.',
        ),
      ],
      [
        'BEM IT Del',
        t('IPTEK · Digital development', 'IPTEK · Pengembangan digital'),
        t(
          'I helped maintain web content, discussed progress with the team and followed up on updates.',
          'Saya membantu mengelola konten web, mendiskusikan progres tim, dan menindaklanjuti pembaruan informasi.',
        ),
      ],
      [
        t('PKM outreach coordinator', 'Koordinator sosialisasi PKM'),
        t('Student Creativity Program', 'Program Kreativitas Mahasiswa'),
        t(
          'I organized information for participants, coordinated communication and followed up with the team.',
          'Saya menyiapkan informasi bagi peserta, mengoordinasikan komunikasi, dan memantau tindak lanjut bersama tim.',
        ),
      ],
    ];
    $('#roles').innerHTML = roles
      .map(
        ([n, m, p], i) =>
          `<article><span class="mono">${m}</span><h3>${n}</h3><p>${p}</p>${i < 3 ? `<button class="link" data-award="${['magang', 'bwf', 'egyic'][i]}">${t('View certificate', 'Lihat sertifikat')} ${icon('ne')}</button>` : ''}</article>`,
      )
      .join('');
    $('#roles').onclick = (e) => {
      const b = e.target.closest('[data-award]');
      if (b) {
        proofOrder = credentials.map((c) => c.key);
        openCert(b.dataset.award);
      }
    };
    $('#community').innerHTML =
      `<p>${t('I won in the Informatics category at the 2023 regency/city stage of the National Science Olympiad (OSN-K). In 2026, I joined the Business Idea category of Garuda Spark NextPreneur in North Sumatra.', 'Saya menjadi pemenang bidang Informatika di OSN-K tingkat kabupaten/kota pada 2023. Pada 2026, saya mengikuti Garuda Spark NextPreneur Sumatera Utara dalam kategori Ide Bisnis.')}</p>
    <p>${t('I have also taken part in a business model canvas competition and a hackathon. At Del, I have been involved in UKM Del Programming, HIMATERA and preparations for PKM and GEMASTIK.', 'Saya juga mengikuti kompetisi Business Model Canvas dan hackathon. Di kampus, saya terlibat dalam UKM Del Programming, HIMATERA serta persiapan PKM dan GEMASTIK.')}</p>`;
    const notes = [
      [
        t('When should a borrowed item return to stock?', 'Kapan stok barang pinjaman bertambah?'),
        t(
          'Test three paths. If the request fails, the loan stays active. If the request succeeds, the item waits for inspection. Only an approved return makes a usable item available again.',
          'Uji tiga jalur. Jika permintaan gagal, pinjaman tetap aktif. Jika berhasil, barang menunggu pemeriksaan. Hanya persetujuan petugas yang membuat barang layak pakai tersedia lagi.',
        ),
        'tingmo',
      ],
      [
        t(
          'How do weekly records become a monthly report?',
          'Bagaimana catatan mingguan menjadi laporan bulanan?',
        ),
        t(
          'Keep the original category next to the standardized category. Sum regular receipts for the period, then check that the two allocations add up to the original amount. Exclude expenses from this split.',
          'Simpan kategori asli bersama kategori baku. Jumlahkan penerimaan biasa dalam periode tersebut lalu cocokkan total kedua alokasi dengan jumlah awal. Keluarkan pengeluaran dari perhitungan alokasi.',
        ),
        'hkbp',
      ],
      [
        t('How would I check an offline balance?', 'Bagaimana cara memeriksa saldo luring?'),
        t(
          'Record one deposit and one expense in airplane mode. Restart the app, then compare the balance with the opening amount plus the deposit minus the expense. Repeat after editing a transaction.',
          'Catat pemasukan dan pengeluaran dalam mode pesawat. Buka ulang aplikasi lalu cocokkan saldo dengan saldo awal ditambah pemasukan dikurangi pengeluaran. Ulangi setelah mengubah satu transaksi.',
        ),
        'catatuangku',
      ],
    ];
    $('#noteList').innerHTML = notes
      .map(
        ([n, d, k]) =>
          `<details><summary>${n}</summary><p>${d}</p><a data-case="${k}" class="link" href="#project/${k}">${projects.find((p) => p.id === k).name}${icon('ne')}</a></details>`,
      )
      .join('');
    $('#sources').innerHTML = projects
      .filter((p) => p.repo)
      .map((p) => link(git + '/' + p.repo, p.name))
      .join('');
  }

  const credentials = window.CREDENTIALS;
  const groups = {
    all: ['All', 'Semua'],
    industry: ['Internship', 'Magang'],
    award: ['Awards', 'Prestasi'],
    course: ['Training', 'Pelatihan'],
    service: ['Contributions', 'Kontribusi'],
    event: ['Participation', 'Partisipasi'],
  };
  let category = 'all',
    expanded = true;
  const certSearch = $('#certSearch');
  function drawGallery() {
    const query = certSearch.value.trim().toLowerCase().split(/\s+/);
    const entries = credentials.filter((c) => {
      const terms = [c.issuer, ...c.title, ...c.detail, ...c.date, ...groups[c.group], c.key]
        .join(' ')
        .toLowerCase();
      return (category === 'all' || category === c.group) && query.every((q) => terms.includes(q));
    });
    $('#certSearch').parentElement.querySelector('.erase').hidden = !certSearch.value;
    galleryOrder = entries.map((c) => c.key);
    const partial = entries.length > 6 && !expanded;
    const visible = partial ? entries.slice(0, 6) : entries;
    $('#certCount').textContent =
      visible.length + t(' of ', ' dari ') + credentials.length + t(' certificates', ' sertifikat');
    $('#certs').innerHTML =
      visible
        .map(
          (c, i) =>
            `<article style="--delay:${(i % 6) * 45}ms"><button type="button" data-cert="${c.key}"><span class="scan"><img loading="lazy" src="images/${c.img}" alt="">${c.key === 'aws' ? '<img class="badge" alt="" src="images/aws-badge.webp">' : ''}<span class="plus">${icon('expand')}</span></span><span class="credential"><span class="credentialType">${l(groups[c.group])}</span><span class="date">${l(c.date)}</span></span><strong>${l(c.title)}</strong><span class="issuer">${c.issuer}</span></button></article>`,
        )
        .join('') ||
      `<div class="empty"><p>${t('No matching certificates.', 'Tidak ada sertifikat yang cocok.')}</p><button class="pill" id="resetCert">${t('Clear filters', 'Atur ulang')}</button></div>`;
    $('#allCerts').hidden = entries.length <= 6;
    $('#allCerts').innerHTML =
      (partial
        ? t('Show all', 'Lihat semua') + ' (' + entries.length + ')'
        : t('Show less', 'Tampilkan lebih sedikit')) + icon(partial ? 'down' : 'up');
    $('#allCerts').setAttribute('aria-expanded', String(!partial));
    all('[data-group]').forEach((b) => b.setAttribute('aria-pressed', String(category === b.dataset.group)));
  }
  function gallery() {
    $('#certFilters').innerHTML = Object.entries(groups)
      .map(([key, n]) => `<button data-group="${key}">${l(n)}</button>`)
      .join('');
    certSearch.placeholder = t('Search certificates', 'Cari sertifikat');
    label(certSearch, certSearch.placeholder);
    drawGallery();
  }
  $('#allCerts').onclick = () => {
    expanded = !expanded;
    drawGallery();
    if (!expanded) $('#sertifikat').scrollIntoView();
    else $('#certs article:nth-child(7) button')?.focus({ preventScroll: true });
  };
  $('#certFilters').onclick = (e) => {
    const b = e.target.closest('[data-group]');
    if (!b) return;
    category = b.dataset.group;
    if (category === 'all') certSearch.value = '';
    expanded = true;
    drawGallery();
  };
  certSearch.oninput = () => {
    expanded = true;
    drawGallery();
  };
  $('#certs').onclick = (e) => {
    if (e.target.id === 'resetCert') {
      certSearch.value = '';
      category = 'all';
      expanded = true;
      drawGallery();
      certSearch.focus();
      return;
    }
    const el = e.target.closest('[data-cert]');
    if (el) {
      proofOrder = galleryOrder;
      openCert(el.dataset.cert);
    }
  };
  function openCert(key) {
    const c = credentials.find((s) => s.key === key);
    if (!c) return;
    const name = l(c.title);
    proofIndex = proofOrder.indexOf(key);
    if (proofIndex < 0) {
      proofOrder = credentials.map((c) => c.key);
      proofIndex = proofOrder.indexOf(key);
    }
    $('#prevProof').hidden = proofOrder.length < 2;
    $('#prevProof .meta').textContent = digits(proofIndex + 1) + ' / ' + digits(proofOrder.length);
    $('#viewerTitle').textContent = name;
    $('#lightbox').classList.remove('expanded');
    $('#lightbox').innerHTML = `<img src="images/${c.img}" alt="${name}">`;
    if ($('#mediaLinks').contains(document.activeElement)) $('#lightbox').focus({ preventScroll: true });
    $('#mediaLinks').innerHTML =
      `<div class="proof"><div class="mono">${l(c.date)} · ${c.issuer}</div><p>${l(c.detail)}</p>${c.publicCopy ? `<small>${t('Public copy with personal ID numbers hidden.', 'Nomor identitas disamarkan pada salinan publik ini.')}</small>` : ''}<div class="links">${c.verify ? link(c.verify, c.key === 'aws' ? t('View on Credly', 'Buka Credly') : t('Verify on Dicoding', 'Verifikasi di Dicoding')) : ''}${link(c.doc ? 'documents/' + c.doc : 'images/' + c.img, c.doc ? t('Open PDF', 'Buka PDF') : t('Open image', 'Buka gambar'))}${c.extra ? link('images/' + c.extra, c.key === 'aws' ? t('View badge', 'Buka lencana') : t('Second copy', 'Salinan kedua')) : ''}<button class="link" data-size>${t('Zoom', 'Perbesar')} ${icon('search')}</button></div></div>`;
    if (!viewer.open) openDialog(viewer);
    else {
      $('#lightbox').scrollTo(0, 0);
      viewer.scrollTop = 0;
    }
  }
  let proofOrder = credentials.map((c) => c.key),
    proofIndex = -1,
    galleryOrder = [];
  function moveProof(by) {
    if (!viewer.open || $('#prevProof').hidden || $('#lightbox').classList.contains('expanded')) return;
    openCert(proofOrder[(proofIndex + proofOrder.length + by) % proofOrder.length]);
  }
  all('[data-move]').forEach(
    (b) =>
      (b.onclick = () => {
        if ($('#lightbox').classList.contains('expanded')) resizeImage();
        moveProof(Number(b.dataset.move));
      }),
  );
  viewer.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key) || $('#lightbox').classList.contains('expanded')) return;
    e.preventDefault();
    moveProof(e.key === 'ArrowRight' ? 1 : -1);
  });
  // Only swipe through certificates while the image is fitted to its viewport.
  let touch;
  const imageBox = $('#lightbox');
  imageBox.addEventListener(
    'touchstart',
    (e) => {
      touch =
        !$('#prevProof').hidden && e.touches.length === 1 && !imageBox.classList.contains('expanded')
          ? e.touches[0]
          : null;
    },
    { passive: true },
  );
  imageBox.addEventListener(
    'touchend',
    (e) => {
      if (!touch) return;
      const point = e.changedTouches[0];
      const dx = point.clientX - touch.clientX,
        dy = point.clientY - touch.clientY;
      if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        if (e.cancelable) e.preventDefault();
        moveProof(dx < 0 ? 1 : -1);
      }
      touch = null;
    },
    { passive: false },
  );
  imageBox.addEventListener('touchcancel', () => {
    touch = null;
  });
  function resizeImage() {
    $('#lightbox').classList.toggle('expanded');
    $('#lightbox').scrollTo(0, 0);
    const z = $('[data-size]');
    if (z)
      z.innerHTML =
        ($('#lightbox').classList.contains('expanded') ? t('Fit', 'Perkecil') : t('Zoom', 'Perbesar')) +
        icon('search');
  }
  $('#mediaLinks').onclick = (e) => {
    if (e.target.closest('[data-size]')) resizeImage();
  };
  $('#lightbox').onkeydown = (e) => {
    if (['Enter', ' '].includes(e.key)) {
      e.preventDefault();
      resizeImage();
    }
  };
  function contact() {
    gallery();
    pauseLabel();
    label($('#lightbox'), t('Toggle image zoom', 'Perbesar atau perkecil gambar'));

    $('#links').innerHTML = [
      ['GitHub', git],
      ['LinkedIn', 'https://www.linkedin.com/in/michael-hutajulu-717953387/'],
      ['WhatsApp', 'https://wa.me/62895360705332'],
      ['Instagram', 'https://www.instagram.com/kael.htjl/'],
    ]
      .map(([n, u]) => link(u, n))
      .join('');
    label($('#copy'), t('Copy email', 'Salin email'));
  }
  let copyTimer;
  $('#copy').onclick = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      const sel = getSelection(),
        r = document.createRange();
      r.selectNodeContents($('.contactRow a'));
      sel.removeAllRanges();
      sel.addRange(r);
      try {
        ok = document.execCommand('copy');
      } catch {}
      if (ok) sel.removeAllRanges();
    }
    $('#message').textContent = ok
      ? t('Copied', 'Disalin')
      : t('Select the address and copy', 'Pilih alamat dan salin');
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => ($('#message').textContent = ''), 3000);
  };
  $('#contactForm form').onsubmit = (e) => {
    e.preventDefault();
    const values = new FormData(e.target);
    location.href =
      'mailto:' +
      email +
      '?subject=' +
      encodeURIComponent(values.get('subject')) +
      '&body=' +
      encodeURIComponent(values.get('body'));
  };

  // Standalone examples use fictitious numbers and never contact a project server.
  const money = (n) => 'Rp ' + n.toLocaleString('id-ID');
  function example(p) {
    let choices;
    if (p.id === 'hkbp')
      choices = [[t('Regular receipts', 'Penerimaan biasa'), 1000000, 10000000, 500000, 4000000]];
    if (p.id === 'catatuangku')
      choices = [
        [t('Income', 'Pemasukan'), 0, 3000000, 50000, 1500000],
        [t('Expenses', 'Pengeluaran'), 0, 3000000, 50000, 250000],
      ];
    if (p.id === 'lajura')
      choices = [
        [t('Rental duration', 'Durasi sewa'), 1, 14, 1, 3],
        [t('Daily rate', 'Tarif per hari'), 200000, 800000, 50000, 300000],
      ];
    if (!choices) return '';
    return `<div class="lab ${p.id}"><h4>${t('Interactive example', 'Simulasi interaktif')}</h4><p>${t('Illustrative values, calculated in your browser.', 'Angka contoh, dihitung di browser Anda.')}</p>${choices.map(([title, min, max, step, value], i) => `<label>${title}<b id="v${i}"></b><input type="range" min="${min}" max="${max}" value="${value}" step="${step}" aria-label="${title}"></label>`).join('')}<output id="calc"></output></div>`;
  }
  function setupExample(p) {
    const sliders = all('.lab input');
    if (!sliders.length) return;
    function draw() {
      const [a, b] = sliders.map((s) => s.valueAsNumber);
      sliders.forEach((s, i) => {
        const txt =
          p.id === 'lajura' && !i
            ? s.value + t(s.value === '1' ? ' day' : ' days', ' hari')
            : money(s.valueAsNumber);
        $('#v' + i).textContent = txt;
        s.setAttribute('aria-valuetext', txt);
      });
      const result =
        p.id === 'hkbp'
          ? [
              ['Huria · 45%', (a * 45) / 100],
              ['Pusat · 55%', (a * 55) / 100],
            ]
          : p.id === 'catatuangku'
            ? [[t('Net balance', 'Saldo bersih'), a - b]]
            : [[t('Rental cost', 'Biaya sewa'), a * b]];
      $('#calc').innerHTML = result
        .map(([title, n]) => `<span>${title}<strong>${money(n)}</strong></span>`)
        .join('');
    }
    sliders.forEach((s) => (s.oninput = draw));
    draw();
  }
  // A short, branching explanation of one TingMo rule.
  function loanDemo() {
    if (!$('#loanDemo')) return;
    const msg = [
      t(
        'A resident is using one item. It is unavailable to other residents.',
        'Satu barang sedang dipakai warga. Warga lain belum bisa meminjamnya.',
      ),
      t(
        'The request failed. The item stays on loan and the resident can try again.',
        'Permintaan gagal terkirim. Barang tetap dipinjam dan warga dapat mencoba lagi.',
      ),
      t(
        'The request reached the officer. Stock stays the same until the item is inspected.',
        'Petugas menerima permintaan. Stok tetap sama selama barang belum diperiksa.',
      ),
      t(
        'The officer confirmed that the item is fit to lend again. One item returns to stock.',
        'Petugas memastikan barang layak dipinjam kembali. Stok bertambah satu.',
      ),
    ];
    const phases = [t('On loan', 'Dipinjam'), t('In review', 'Diperiksa'), t('Available', 'Tersedia')];
    const next = [
      [
        [2, t('Request return', 'Ajukan pengembalian')],
        [1, t('Simulate failure', 'Coba jika gagal')],
      ],
      [[2, t('Retry request', 'Kirim ulang')]],
      [[3, t('Confirm return', 'Konfirmasi pengembalian')]],
      [[0, t('Start again', 'Ulangi')]],
    ];
    const view = $('#loanDemo');
    view.innerHTML = `<h4>${t('Simulation · Returning an item', 'Simulasi · Pengembalian barang')}</h4><div class="phases">${phases.map((s, i) => `<span><b>${i + 1}</b>${s}</span>`).join('')}</div><div aria-live="polite"><p></p><strong></strong></div><div class="actions"></div>`;
    function go(state) {
      const stage = [0, 0, 1, 2][state];
      view.style.setProperty('--position', stage * 33.333 + '%');
      view.querySelectorAll('.phases span').forEach((el, i) => el.classList.toggle('passed', i <= stage));
      view.querySelector('p').textContent = msg[state];
      view.querySelector('strong').textContent =
        t('Items available', 'Stok tersedia') + '   ' + (stage === 2 ? 1 : 0) + ' / 1';
      view.querySelector('.actions').innerHTML = next[state]
        .map(([key, name]) => `<button data-go="${key}">${name}</button>`)
        .join('');
    }
    view.onclick = (e) => {
      if (e.target.matches('button[data-go]')) {
        go(Number(e.target.dataset.go));
        view.querySelector('button').focus({ preventScroll: true });
      }
    };
    go(0);
  }

  $('#lightbox').onclick = resizeImage;
  viewer.addEventListener('close', () => $('#lightbox').classList.remove('expanded'));
  const syncLock = () =>
    document.body.classList.toggle('locked', study.open || viewer.open || finder.open || $('#arcade').open);
  const openDialog = (dlg) => {
    if (!dlg.open) dlg.showModal();
    syncLock();
    dlg.scrollTop = 0;
    dlg.querySelector('[data-close]').focus({ preventScroll: true });
  };
  function showProject(p) {
    const i = projects.indexOf(p),
      next = projects[(i + 1) % projects.length];
    $('#dialogLabel').textContent = t('Project', 'Proyek') + ' / ' + digits(i + 1);
    $('#inside').innerHTML = `<h2 id="studyTitle">${p.name}</h2><p class="byline">${l(p.role)}</p>${stack(p)}
 ${p.id === 'tingmo' ? '<section id="loanDemo"></section>' : ''}
 ${p.img ? `<button class="frame ${['tingmo', 'galonku'].includes(p.id) ? 'tall' : ''}" data-zoom="${p.img}" data-title="${p.name}" aria-label="${t('Enlarge image', 'Perbesar gambar')}"><img src="images/${p.img}" alt="${p.name}"><span>${icon('search')}</span></button>` : example(p)}
 ${[
   ['problem', t('The problem', 'Masalah')],
   ['work', t('My contribution', 'Kontribusi saya')],
   ['detail', t('Design decision', 'Keputusan desain')],
 ]
   .map(([k, n]) => `<h4>${n}</h4><p>${l(p[k])}</p>`)
   .join('')}
 <div class="actions">${p.repo ? link(git + '/' + p.repo, t('Source on GitHub', 'Kode di GitHub')) : ''}<a class="link" data-case="${next.id}" href="#project/${next.id}">${t('Next', 'Berikutnya')} · ${next.name} ${icon('ne')}</a></div>`;
    setupExample(p);
    loanDemo();
    if (study.open && animateOK())
      $('#inside').animate(
        [
          { opacity: 0.2, translate: '10px 0' },
          { opacity: 1, translate: '0 0' },
        ],
        { duration: 370, easing: 'cubic-bezier(.16,.82,.24,1)' },
      );
    openDialog(study);
  }
  function readHash() {
    const p = projects.find((p) => location.hash === '#project/' + p.id);
    if (viewer.open) viewer.close();
    if (p) showProject(p);
    else if (study.open) {
      study.close();
      syncLock();
    }
  }
  function closeDialog(dlg) {
    if (dlg === study && location.hash.startsWith('#project/')) {
      if (history.state?.caseOpen) {
        history.back();
        return;
      }
      history.replaceState(null, '', location.href.split('#')[0] + '#proyek');
      $('#proyek').scrollIntoView({ behavior: 'instant' });
    }
    dlg.close();
    syncLock();
  }
  for (const dlg of [study, viewer]) {
    dlg.addEventListener('cancel', (e) => {
      e.preventDefault();
      closeDialog(dlg);
    });
    dlg.addEventListener('close', syncLock);
    dlg.addEventListener('click', (e) => {
      if (e.target.closest('[data-close]')) closeDialog(dlg);
      else if (e.target === dlg) {
        const r = dlg.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
          closeDialog(dlg);
      }
    });
  }
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-case]'),
      zoom = e.target.closest('[data-zoom]');
    if (el && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      const href = el.getAttribute('href');
      if (study.open) history.replaceState(history.state, '', href);
      else history.pushState({ caseOpen: true }, '', href);
      readHash();
    }
    if (zoom) {
      $('#prevProof').hidden = true;
      $('#mediaLinks').innerHTML = '';
      $('#lightbox').classList.remove('expanded');
      $('#viewerTitle').textContent = zoom.dataset.title;
      $('#lightbox').innerHTML = `<img src="images/${zoom.dataset.zoom}" alt="${zoom.dataset.title}">`;
      openDialog(viewer);
    }
  });
  addEventListener('hashchange', readHash);

  // Keyboard navigation and quick access to the full portfolio.
  const finder = $('#finder'),
    q = $('#q'),
    hits = $('#matches');
  let active = 0,
    quickResults = [];
  function queryAll() {
    const tokens = termList(q.value);
    const matches = (predicate) => tokens.every(predicate);
    const build = (label, group, perform) => ({ label, group, perform });
    const sections = ['proyek', 'tentang', 'pengalaman', 'sertifikat', 'kontak'].map((key) => {
      const target = document.getElementById(key);
      const label = target.querySelector('h2').textContent;
      return build(label, t('Section', 'Bagian'), () => {
        location.hash = key;
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        target.scrollIntoView();
      });
    });
    quickResults = [
      ...sections.filter(({ label }) => matches((k) => label.toLowerCase().includes(k))),
      ...projects
        .filter((p) => projectMatches(p, tokens))
        .map((p) =>
          build(p.name, t('Project', 'Proyek'), () => {
            history.pushState({ caseOpen: true }, '', '#project/' + p.id);
            readHash();
          }),
        ),
      ...credentials
        .filter((c) => {
          const terms = [...c.title, c.issuer, c.key, ...c.date, ...groups[c.group]].join(' ').toLowerCase();
          return matches((k) => terms.includes(k));
        })
        .map((c) =>
          build(l(c.title), t('Certificate', 'Sertifikat'), () => {
            proofOrder = credentials.map((i) => i.key);
            openCert(c.key);
          }),
        ),
    ];
    const fragment = document.createDocumentFragment();
    quickResults.forEach(({ label, group }, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.hit = i;
      b.id = 'result-' + i;
      const n = document.createElement('span');
      n.textContent = label;
      const g = document.createElement('span');
      g.className = 'meta';
      g.textContent = group;
      b.append(n, g);
      fragment.append(b);
    });
    if (!quickResults.length) {
      const p = document.createElement('p');
      p.textContent = t(
        'No results. Try a project name or technology.',
        'Belum ada hasil. Coba nama proyek atau teknologi.',
      );
      fragment.append(p);
    }
    hits.replaceChildren(fragment);
    hits.scrollTop = 0;
    choose(0);
  }
  function choose(n) {
    const items = hits.querySelectorAll('button');
    if (!items.length) {
      q.removeAttribute('aria-activedescendant');
      return;
    }
    active = (n + items.length) % items.length;
    items.forEach((b, i) => b.classList.toggle('on', i === active));
    const el = items[active];
    q.setAttribute('aria-activedescendant', el.id);
    if (el.offsetTop < hits.scrollTop) hits.scrollTop = el.offsetTop;
    if (el.offsetTop + el.offsetHeight > hits.scrollTop + hits.clientHeight)
      hits.scrollTop = el.offsetTop + el.offsetHeight - hits.clientHeight;
  }
  function goQuick(i) {
    const item = quickResults[i];
    if (!item) return;
    finder.close();
    syncLock();
    item.perform();
  }
  q.oninput = queryAll;
  q.onkeydown = (e) => {
    if (e.isComposing) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      finder.close();
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      choose(active + (e.key === 'ArrowDown' ? 1 : -1));
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      goQuick(active);
    }
  };
  hits.onclick = (e) => {
    const btn = e.target.closest('[data-hit]');
    if (btn) goQuick(Number(btn.dataset.hit));
  };
  finder.onclose = syncLock;
  finder.onclick = (e) => {
    if (e.target.closest('[data-close]')) finder.close();
    if (e.target === finder) {
      const b = finder.getBoundingClientRect();
      if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
        finder.close();
    }
  };
  function toggleFind() {
    if (study.open || viewer.open || $('#arcade').open) return;
    if (finder.open) {
      finder.close();
      return;
    }
    menu(false);
    q.value = '';
    q.placeholder = t('Projects, skills, certificates…', 'Proyek, keahlian, sertifikat…');
    label(q, q.placeholder);
    finder.showModal();
    syncLock();
    queryAll();
    q.focus();
  }
  $('#quick').onclick = toggleFind;
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !e.altKey && !e.shiftKey) {
      e.preventDefault();
      toggleFind();
    }
  });

  function render() {
    root.lang = id ? 'id' : 'en';
    all('[data-id]').forEach((n) => (n.textContent = n.dataset[root.lang]));
    $('#lang').textContent = root.lang.toUpperCase();
    label($('#lang'), root.lang.toUpperCase() + ' · ' + t('Ganti ke Bahasa Indonesia', 'Switch to English'));
    $('#navMenu').setAttribute('aria-label', t('Main', 'Utama'));
    all('[data-close]').forEach((b) => label(b, t('Close', 'Tutup')));
    all('[data-cv]').forEach((a) => (a.href = baseFile + 'CV_' + root.lang.toUpperCase() + '.pdf'));
    $('[data-book]').href = baseFile + 'Portfolio_' + root.lang.toUpperCase() + '.pdf';
    paintTheme();
    work();
    background();
    contact();
    observe();
    update();
  }
  $('#lang').onclick = () => {
    const anchor = all('main > section')
      .filter((s) => s.getBoundingClientRect().top < 120)
      .pop();
    const offset = anchor?.getBoundingClientRect().top;
    id = !id;
    remember('lang', id ? 'id' : 'en');
    render();
    if (anchor) window.scrollBy({ top: anchor.getBoundingClientRect().top - offset, behavior: 'instant' });
  };
  let scrollQueued = false;
  function update() {
    $('#siteHeader').classList.toggle('pinned', scrollY > 20);
    const max = root.scrollHeight - innerHeight;
    $('#progress').style.transform = `scaleX(${max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0})`;
    const current = all('main > section')
      .filter((s) => s.getBoundingClientRect().top <= innerHeight * 0.32)
      .pop();
    all('nav a').forEach((a) => {
      const active = a.hash === '#' + current?.id;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    scrollQueued = false;
  }
  const requestUpdate = () => {
    if (!scrollQueued) {
      scrollQueued = true;
      requestAnimationFrame(update);
    }
  };
  addEventListener('scroll', requestUpdate, { passive: true });
  addEventListener('resize', requestUpdate);
  const observer =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries, obs) => {
            for (const entry of entries)
              if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                obs.unobserve(entry.target);
              }
          },
          { rootMargin: '0px 0px -5% 0px' },
        )
      : null;
  function observe() {
    observer?.disconnect();
    if (animateOK())
      all(
        '.section-top,.split,.bio,#roles article,.showcase,#certs article,.profilePortrait,.contactGrid,.journey h2',
      ).forEach((el) => observer?.observe(el));
  }
  const timeFormat = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
  });
  const tick = () => {
    $('#localTime').textContent = $('#clock').textContent = timeFormat.format(new Date()) + ' WIB';
  };
  $('#year').textContent = new Date().getFullYear();
  render();
  tick();
  setInterval(tick, 15000);

  readHash();
})();

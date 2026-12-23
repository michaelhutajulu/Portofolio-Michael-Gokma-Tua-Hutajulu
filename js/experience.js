(() => {
  'use strict';
  const rail = document.querySelector('#milestone'),
    roles = document.querySelector('#roles');
  const media = matchMedia('(min-width:801px) and (min-height:570px)');
  const icons = [
    '<path d="M25 84H135L117 110H49ZM33 92H128M52 84V62H112V84M64 62V43H92L104 62M80 43V24M71 32H89M62 71H68M80 71H86M98 71H104M55 100H61M100 100H106"/>',
    '<path d="M80 54Q57 31 29 38V94Q57 88 80 110Q103 88 131 94V38Q103 31 80 54V110M20 47V103Q50 96 80 116Q109 96 140 103V47M41 53Q55 52 68 62M41 65Q55 64 68 74M41 77Q55 76 68 86M92 62Q105 52 119 53M92 74Q105 64 119 65M92 86Q105 76 119 77"/>',
    '<circle cx="80" cy="71" r="46"/><ellipse cx="80" cy="71" rx="23" ry="46"/><path d="M80 25V117M34 71H126M40 49Q80 64 120 49M40 94Q80 79 120 94"/><ellipse cx="80" cy="71" rx="71" ry="19" transform="rotate(-30 80 71)"/>',
    '<path d="M27 32H133V96H27ZM22 96H138V103H22ZM80 103V120M52 120L66 103M108 120L94 103M62 52L48 64L62 76M98 52L112 64L98 76M87 46L73 82"/>',
    '<rect x="28" y="31" width="104" height="79" rx="6"/><path d="M28 48H132M41 39H42M50 39H51M59 39H60M41 60H70V95H41ZM83 62H119M83 72H119M83 82H112M83 92H100"/>',
    '<path d="M31 54H63L111 30V102L63 78H31ZM43 78L51 111H68L60 78M63 54V78M31 60H22V72H31M111 55Q131 66 111 77M134 66H145M130 46L138 38M130 86L138 94M101 38V94"/>',
  ];
  let steps = [],
    controls = [],
    selected = -1,
    queued = false;
  const rings = Array.from(
    { length: 7 },
    (_, i) =>
      `<ellipse cx="180" cy="103" rx="${92 + i * 13}" ry="${92 - i * 4}" transform="rotate(${i * 3 - 18} 180 103)" opacity="${0.39 - 0.05 * i}"/>`,
  ).join('');
  const route = `<svg class="engraving" aria-hidden="true" viewBox="0 0 360 206" fill="none" stroke="currentColor"><g stroke-width=".9">${rings}</g><circle class="satellite" cx="180" cy="11" r="4" fill="currentColor"/><g id="motif" transform="translate(100 32)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"></g></svg>`;
  function indicate(i) {
    if (i === selected || !steps[i]) return;
    if (steps[selected]) steps[selected].classList.remove('currentRole');
    selected = i;
    steps[i].classList.add('currentRole');
    controls.forEach((b, n) => b.setAttribute('aria-current', String(n === i)));
    rail.querySelector('#motif').innerHTML = `<g>${icons[i % icons.length]}</g>`;
    rail.querySelector('.milestoneName').textContent = steps[i].querySelector('h3').textContent;
  }
  function read() {
    queued = false;
    if (!media.matches || !steps.length) return;
    const anchor = Math.min(innerHeight * 0.34, 206);
    let i = 0;
    for (let j = 1; j < steps.length; j++) {
      if (steps[j].getBoundingClientRect().top > anchor) break;
      i = j;
    }
    indicate(i);
  }
  function schedule() {
    if (!queued && media.matches) {
      queued = true;
      requestAnimationFrame(read);
    }
  }
  function draw() {
    selected = -1;
    steps = Array.from(roles.querySelectorAll('article'));
    const id = document.documentElement.lang === 'id';
    rail.innerHTML =
      route +
      `<div class="milestoneName"></div><div class="waypoints" role="group" aria-label="${id ? 'Pilih pengalaman' : 'Choose an experience'}">${steps
        .map((article, i) => {
          const title = article.querySelector('h3').textContent;
          return `<button type="button" title="${title}" aria-label="${String(i + 1).padStart(2, '0')} · ${title}">${String(i + 1).padStart(2, '0')}</button>`;
        })
        .join('')}</div>`;
    controls = Array.from(rail.querySelectorAll('button'));
    controls.forEach(
      (b, i) =>
        (b.onclick = () => {
          const reduce =
            matchMedia('(prefers-reduced-motion: reduce)').matches ||
            document.documentElement.classList.contains('paused');
          steps[i].scrollIntoView({ block: 'start', behavior: reduce ? 'instant' : 'smooth' });
        }),
    );
    read();
  }
  draw();
  new MutationObserver(draw).observe(roles, { childList: true });
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  if (window.ResizeObserver) new ResizeObserver(schedule).observe(document.body);
  const certs = document.getElementById('certs');
  const buttons = Array.from(document.querySelectorAll('[data-arrange]'));
  function layout(list) {
    certs.classList.toggle('condensed', list);
    buttons.forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.arrange === 'list') === list)));
  }
  buttons.forEach((b) => (b.onclick = () => layout(b.dataset.arrange === 'list')));
})();

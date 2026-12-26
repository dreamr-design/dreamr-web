// Sublevel: mobile menu, preview players, Camelot wheel, billing toggle, reveals.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
if (menuBtn && nav) {
  const setOpen = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };
  menuBtn.addEventListener('click', () => setOpen(menuBtn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); menuBtn.focus(); }
  });
}

// Waveforms: seeded bar heights, so each pack keeps its own shape on every load.
function mulberry32(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
document.querySelectorAll('.wave').forEach((wave) => {
  const rand = mulberry32(Number(wave.dataset.seed) || 1);
  const count = Number(wave.dataset.bars) || 48;
  const heights = Array.from({ length: count }, (_, i) => {
    const envelope = 0.45 + 0.55 * Math.sin((Math.PI * (i + 0.5)) / count);
    return Math.round((0.2 + rand() * 0.8) * envelope * 100);
  });
  const row = (cls) => `<span class="wave__row ${cls}" aria-hidden="true">${heights.map((h) => `<span style="--h:${h}%"></span>`).join('')}</span>`;
  wave.innerHTML = row('') + row('wave__row--fill');
});

// Preview players: a fake playback state, one at a time.
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
let current = null;
function stop(p) {
  cancelAnimationFrame(p.raf);
  p.btn.setAttribute('aria-pressed', 'false');
  current = null;
}
document.querySelectorAll('[data-player]').forEach((root) => {
  const btn = root.querySelector('.play');
  const wave = root.querySelector('.wave');
  const time = root.querySelector('.time');
  const duration = Number(root.dataset.duration) || 30;
  const p = { btn, elapsed: 0, last: 0, raf: 0 };
  const render = () => {
    const shown = reduceMotion ? Math.floor(p.elapsed) : p.elapsed;
    wave.style.setProperty('--p', `${(shown / duration) * 100}%`);
    time.textContent = fmt(p.elapsed > 0 ? p.elapsed : duration);
  };
  const tick = (now) => {
    p.elapsed += (now - p.last) / 1000;
    p.last = now;
    if (p.elapsed >= duration) { p.elapsed = 0; render(); stop(p); return; }
    render();
    p.raf = requestAnimationFrame(tick);
  };
  btn.addEventListener('click', () => {
    if (current === p) { stop(p); return; }
    if (current) stop(current);
    current = p;
    btn.setAttribute('aria-pressed', 'true');
    p.last = performance.now();
    p.raf = requestAnimationFrame(tick);
  });
  render();
});

// Camelot wheel: a key mixes into its neighbours and its relative major or minor.
const wheel = document.querySelector('.cw');
if (wheel) {
  const segs = [...wheel.querySelectorAll('.cw__seg')];
  const hubKey = wheel.querySelector('.cw__hub-key');
  const hubName = wheel.querySelector('.cw__hub-name');
  const readout = document.querySelector('.cw__readout');
  const step = (n) => ((n + 11) % 12) + 1;
  const select = (seg) => {
    const key = seg.dataset.key;
    const n = parseInt(key, 10);
    const letter = key.slice(-1);
    const mixes = [`${step(n - 1)}${letter}`, `${step(n + 1)}${letter}`, `${n}${letter === 'A' ? 'B' : 'A'}`];
    segs.forEach((s) => {
      s.classList.toggle('is-active', s === seg);
      s.classList.toggle('is-mix', mixes.includes(s.dataset.key));
      s.setAttribute('aria-pressed', String(s === seg));
    });
    hubKey.textContent = key;
    hubName.textContent = seg.dataset.name;
    readout.textContent = `${key} · ${seg.dataset.name}. Mixes into ${mixes[0]}, ${mixes[1]} and ${mixes[2]}.`;
  };
  segs.forEach((seg) => {
    seg.addEventListener('click', () => select(seg));
    seg.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(seg); }
    });
  });
}

// Billing toggle: every [data-monthly] element carries both texts.
const billing = document.querySelectorAll('[data-billing]');
billing.forEach((btn) => btn.addEventListener('click', () => {
  const mode = btn.dataset.billing;
  billing.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
  document.querySelectorAll('[data-monthly]').forEach((el) => { el.textContent = el.dataset[mode]; });
}));

// Reveal on scroll
const reveals = document.querySelectorAll('.reveal');
if (!reduceMotion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-in'));
}

// Slapform: submit in place when the library is loaded, otherwise the form posts natively.
document.querySelectorAll('form[data-slapform]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    if (!window.Slapform) return;
    event.preventDefault();
    const status = form.querySelector('[role="status"]') || form.appendChild(Object.assign(document.createElement('p'), { className: 'form-status', role: 'status' }));
    const button = form.querySelector('[type="submit"]');
    if (button) button.disabled = true;
    new window.Slapform().submit(form.action.split('/').pop(), Object.fromEntries(new FormData(form)))
      .then(() => {
        status.textContent = form.dataset.slapformSuccess || 'Thanks, your message was sent.';
        form.reset();
      })
      .catch((error) => {
        status.textContent = error.message || 'Something went wrong. Please try again.';
      })
      .finally(() => {
        if (button) button.disabled = false;
      });
  });
});

// Google Analytics: start gtag with the measurement id the page carries, when it carries one.
(() => {
  const id = document.querySelector('meta[name="ga-measurement-id"]')?.content;
  if (!id) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id);
})();
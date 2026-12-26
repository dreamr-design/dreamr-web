// OddMass shared behavior: performance knobs, hero intro, menu, header, reveals, counters, glass light
// (specular, rim and tilt) and the footer wordmark fit. Motion runs from one rAF loop and touches only
// transform, opacity and CSS variables. The stone mass, the home hero letters and the home sky follow below.
(() => {
  'use strict';

  // Performance knobs: trade a little look for speed. Every page reads them once at load.
  // fps is how many times a second a part redraws. Infinity means every display frame (the
  // full look); 30 or 24 saves work, and the motion keeps its speed at any value.
  const KNOBS = {
    sky: {
      on: true, // the home star sky; false leaves the hero plain black with no WebGL
      fps: Infinity, // sky redraws per second
      scale: 0.7, // sky render resolution, 1 is full; lower is softer and much cheaper
      maxDpr: 1.5, // pixel density cap on retina screens; 1 roughly halves the sky's work again
    },
    blob: {
      fps: 30, // the stone's shape redraws per second; its drift still moves every frame
      edge: true, // the stone's rough mineral edge filter; false draws a smooth, cheaper outline
    },
    letters: {
      fps: Infinity, // home title updates per second (swell, sheen, focus)
      grainFps: 24, // how often the title's film grain jumps per second
      focusBlur: 0.013, // depth blur on out-of-focus letters, in em; 0 turns the blur off
    },
    glass: {
      blur: 1, // multiplier on every frosted glass blur (header, buttons, cards); 0 = no blur
    },
    grain: {
      on: true, // the film grain over the whole page; false removes it
    },
  };

  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  root.style.setProperty('--glass-blur', KNOBS.glass.blur);
  root.classList.toggle('no-glass-blur', KNOBS.glass.blur === 0);
  root.classList.toggle('no-grain', !KNOBS.grain.on);

  // A frame gate for fps redraws a second. Its clock advances by whole steps, so 60Hz frames
  // average the target (24 runs as a 3-2 cadence) instead of rounding to 20.
  function paced(fps) {
    if (fps === Infinity) return () => true;
    const step = 1000 / fps;
    let at = 0;
    return (now) => {
      if (now - at < step) return false;
      at = Math.max(at + step, now - step);
      return true;
    };
  }

  const pointer = { x: innerWidth / 2, y: innerHeight / 2, moved: false, gone: false, at: 0 };
  const tasks = [];
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.moved = true;
    pointer.gone = false;
    pointer.at = performance.now();
  }, { passive: true });
  // A pointerout with no related target is the pointer leaving the window.
  document.addEventListener('pointerout', (e) => {
    if (e.pointerType === 'touch' || e.relatedTarget) return;
    pointer.gone = true;
    pointer.at = performance.now();
  }, { passive: true });

  function loop() {
    let last = performance.now();
    const frame = (now) => {
      const dt = clamp((now - last) / 1000, 1 / 240, 1 / 20);
      last = now;
      for (const task of tasks) task(dt, now);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  // Scales el's font-size down until its widest line fits el's width, divided by reserve
  // when the caller needs spare room (the hero letters widen under the pointer).
  function fit(el, lines, reserve = 1) {
    el.style.fontSize = '';
    const base = parseFloat(getComputedStyle(el).fontSize);
    const widest = Math.max(...lines.map((l) => l.scrollWidth));
    const avail = el.clientWidth / reserve;
    if (widest > avail) el.style.fontSize = `${(base * avail / widest).toFixed(2)}px`;
  }

  function menu() {
    const btn = $('[data-menu-toggle]');
    const nav = $('[data-nav]');
    if (!btn || !nav) return;
    const label = $('.menu-toggle__label', btn);
    const set = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      label.textContent = open ? 'Close' : 'Menu';
      nav.classList.toggle('is-open', open);
      root.classList.toggle('menu-open', open);
      if (open) $('a', nav).focus();
    };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !nav.classList.contains('is-open')) return;
      set(false);
      btn.focus();
    });
    matchMedia('(min-width: 900px)').addEventListener('change', (e) => { if (e.matches) set(false); });
  }

  function header() {
    const h = $('[data-header]');
    if (!h) return;
    let lastY = scrollY;
    h.addEventListener('focusin', () => h.classList.remove('is-hidden'));
    addEventListener('scroll', () => {
      const y = scrollY;
      if (Math.abs(y - lastY) < 8) return;
      const menuOpen = root.classList.contains('menu-open');
      h.classList.toggle('is-hidden', y > lastY && y > 240 && !menuOpen);
      lastY = y;
    }, { passive: true });
  }

  function reveals() {
    const els = $$('.reveal');
    if (!els.length) return;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    els.forEach((el) => io.observe(el));
  }

  function counters() {
    const els = $$('[data-count]');
    if (!els.length || reduce || !('IntersectionObserver' in window)) return;
    const run = (el) => {
      const end = parseInt(el.dataset.count, 10);
      const t0 = performance.now();
      const dur = 1400;
      const tick = (now) => {
        const p = clamp((now - t0) / dur, 0, 1);
        const e = 1 - (1 - p) ** 3;
        el.textContent = String(Math.round(end * e));
        if (p < 1) requestAnimationFrame(tick);
      };
      el.textContent = '0';
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        run(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.6 });
    els.forEach((el) => io.observe(el));
  }

  // Glass panels catch a specular spot where the pointer is, the rim rotates toward it and
  // tilt cards lean. One pass per frame reads the shared pointer against every panel's
  // rect (no per-panel enter or leave state, so a fast sweep cannot strand a highlight);
  // the spot fades with distance and goes out when the pointer leaves the window.
  function glassLight() {
    if (!fine || reduce) return;
    const panels = $$('[data-spec]').map((el) => ({ el, tilt: el.hasAttribute('data-tilt'), rx: 0, ry: 0, tx: 0, ty: 0 }));
    if (!panels.length) return;
    const REACH = 64;
    let seenAt = -1;
    let seenY = -1;
    let seenGone = null;
    tasks.push(() => {
      if (pointer.at !== seenAt || scrollY !== seenY || pointer.gone !== seenGone) {
        seenAt = pointer.at;
        seenY = scrollY;
        seenGone = pointer.gone;
        const live = pointer.moved && !pointer.gone;
        // Every rect is read before any panel is written, so the reads share one layout.
        const rects = panels.map((p) => p.el.getBoundingClientRect());
        panels.forEach((p, i) => {
          const r = rects[i];
          const x = pointer.x - r.left;
          const y = pointer.y - r.top;
          const inside = live && x >= 0 && y >= 0 && x <= r.width && y <= r.height;
          const out = Math.hypot(Math.max(-x, 0, x - r.width), Math.max(-y, 0, y - r.height));
          const near = live ? clamp(1 - out / REACH, 0, 1) : 0;
          const ang = Math.atan2(y - r.height / 2, x - r.width / 2) * 180 / Math.PI + 90;
          p.el.style.setProperty('--mx', `${x.toFixed(1)}px`);
          p.el.style.setProperty('--my', `${y.toFixed(1)}px`);
          p.el.style.setProperty('--spec', near.toFixed(3));
          p.el.style.setProperty('--angle', `${ang.toFixed(1)}deg`);
          if (!p.tilt) return;
          p.ty = inside ? (x / r.width - 0.5) * 8 : 0;
          p.tx = inside ? (0.5 - y / r.height) * 8 : 0;
        });
      }
      for (const p of panels) {
        if (!p.tilt) continue;
        if (Math.abs(p.rx - p.tx) < 0.02 && Math.abs(p.ry - p.ty) < 0.02) {
          if (!p.tx && !p.ty && p.el.style.transform) { p.rx = 0; p.ry = 0; p.el.style.transform = ''; }
          continue;
        }
        p.rx = lerp(p.rx, p.tx, 0.12);
        p.ry = lerp(p.ry, p.ty, 0.12);
        p.el.style.transform = `perspective(900px) rotateX(${p.rx.toFixed(2)}deg) rotateY(${p.ry.toFixed(2)}deg)`;
      }
    });
  }

  // The header and hero wait hidden (styles.css) for the web fonts, so the intro never plays
  // in a fallback face; a slow font network gets the fallback after a second. The forced
  // layout starts the hero's font loads first, so fonts.ready waits for them.
  function intro() {
    void root.offsetWidth;
    // Once the CSS failsafe has begun showing the hero, a late start leaves it shown
    // (.is-shown) rather than hiding it again, here or when the fonts come in.
    const holding = () => {
      const holds = document.getAnimations().filter((a) => a.animationName === 'om-hold');
      return holds.length > 0 && holds.every((a) => a.currentTime < a.effect.getTiming().delay);
    };
    const play = () => root.classList.add(holding() ? 'is-intro' : 'is-shown');
    if (!holding()) return Promise.resolve(play());
    const limit = new Promise((done) => setTimeout(done, 1000));
    return Promise.race([document.fonts.ready, limit]).then(play);
  }

  // The giant footer wordmark is one nowrap line fitted to its wrap on every page.
  function footerWord() {
    const word = $('[data-fit-word]');
    if (!word) return;
    const refit = () => fit(word, [word], 1.01);
    refit();
    document.fonts.ready.then(refit);
    addEventListener('resize', refit, { passive: true });
  }

  window.OM = { knobs: KNOBS, paced, pointer, tasks, reduce, fine, clamp, lerp, fit, intro: intro() };

  menu();
  header();
  reveals();
  counters();
  glassLight();
  footerWord();
  loop();
})();

// OddMass stone mass: one component mounted on every [data-mass] container. The outline
// is a ring of points with noise-perturbed radii joined by Catmull-Rom curves, pushed
// through feTurbulence displacement for a mineral edge. On a cycle it forms into a
// four-point star, a circle and a square, each held while it keeps undulating, with
// amorphous drift in between. The ring reaches toward the pointer and springs back (less
// while a shape is held), the holographic rim gradient faces the pointer and the whole mass
// drifts with pointer and scroll. Runs after the shared block above and shares its pointer and
// task list through window.OM.
(() => {
  'use strict';

  const { knobs, paced, pointer, tasks, reduce, fine, clamp, lerp } = window.OM;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const N = 24;
  const R = 230;
  const CX = 300;
  const CY = 300;
  const TAU = Math.PI * 2;

  // Cycle: amorphous, ease into a shape, hold, dissolve, repeat with the next shape. The
  // first amorphous period is short so the star starts forming 1.5s after load.
  const AMORPH = 4;
  const EASE_IN = 1.2;
  const HOLD = 1.2;
  const EASE_OUT = 1.2;
  const FIRST_AMORPH = 1.5;
  const PERIOD = AMORPH + EASE_IN + HOLD + EASE_OUT;
  const HELD_NOISE = 0.3;
  const HELD_PULL = 0.3;
  const PULL = 0.3;
  const SPREAD = 0.6;
  const smooth = (p) => p * p * (3 - 2 * p);
  // An amount at full strength while amorphous, eased down to its held share as k forms.
  const held = (share, k) => 1 - (1 - share) * k;
  // Tenths are below a pixel at any mass size and keep the path string short.
  const f = (v) => Math.round(v * 10) / 10;

  // A slow field over angle and time that keeps every shape a little uneven: the star's
  // legs differ in length, width and lean, the circle goes off-round, the square bows.
  const drift = (a, t, seed) => 0.6 * Math.sin(a + 0.29 * t + seed) + 0.4 * Math.cos(2 * a - 0.21 * t + 2 * seed);
  const SHAPES = [
    (a, t) => {
      const lean = a + 0.12 * drift(a, t, 1);
      const sharp = 5 + 1.6 * drift(a, t, 2);
      return (0.42 + 0.76 * Math.abs(Math.cos(2 * lean)) ** sharp) * (1 + 0.12 * drift(a, t, 3));
    },
    (a, t) => 1 + 0.05 * drift(a, t, 4) + 0.025 * Math.sin(0.8 * t),
    (a, t) => {
      const lean = a + 0.04 * drift(a, t, 5);
      const side = Math.min(0.95 / Math.max(Math.abs(Math.cos(lean)), Math.abs(Math.sin(lean))), 1.32);
      return side * (1 + 0.05 * drift(a, t, 6));
    },
  ];

  // How formed the mass is at cycle time c, 0 amorphous to 1 held in shape.
  function formed(c) {
    if (c < AMORPH) return 0;
    c -= AMORPH;
    if (c < EASE_IN) return smooth(c / EASE_IN);
    c -= EASE_IN;
    if (c < HOLD) return 1;
    c -= HOLD;
    return 1 - smooth(c / EASE_OUT);
  }

  const noise = (a, t) => 0.09 * Math.sin(t * 0.7 + a * 3) + 0.06 * Math.cos(t * 1.1 - a * 5) + 0.05 * Math.sin(a * 7 + 1);

  // The outline at time t: the shape blended in by k, the ring noise eased to its held share
  // as k forms, plus each point's pointer reach.
  function outline(t, k, shape, reach) {
    const pts = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * TAU;
      const r = R * (lerp(1, shape(a, t), k) + noise(a, t) * held(HELD_NOISE, k)) + reach[i];
      pts.push([CX + Math.cos(a) * r, CY + Math.sin(a) * r]);
    }
    let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let i = 0; i < N; i++) {
      const p0 = pts[(i - 1 + N) % N];
      const p1 = pts[i];
      const p2 = pts[(i + 1) % N];
      const p3 = pts[(i + 2) % N];
      const c1x = p1[0] + (p2[0] - p0[0]) / 6;
      const c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6;
      const c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += `C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(p2[0])} ${f(p2[1])}`;
    }
    return `${d}Z`;
  }

  function mount(el) {
    const paths = $$('[data-mass-path]', el);
    const grad = $('[data-mass-grad]', el);
    const disp = $('feDisplacementMap', el);
    // Without the mineral edge the paths draw unfiltered and the displacement is never written.
    if (!knobs.blob.edge) $(`[filter="url(#${disp.parentNode.id})"]`, el).removeAttribute('filter');
    const box = $('svg', el).viewBox.baseVal;
    const reach = new Float32Array(N);
    const vel = new Float32Array(N);
    let scale = '';
    const draw = (t, k, shape) => {
      const d = outline(t, k, shape, reach);
      paths.forEach((p) => p.setAttribute('d', d));
      // The mineral edge settles as the shape forms but keeps breathing. A new scale rebuilds
      // the filter, so it is written only on a half-unit step, below a visible change.
      const next = String(Math.round((70 - 54 * k + 6 * Math.sin(t * 1.4)) * 2) / 2);
      if (knobs.blob.edge && next !== scale) disp.setAttribute('scale', (scale = next));
    };
    draw(0, 0, SHAPES[0]);
    grad.setAttribute('gradientTransform', `rotate(35 ${CX} ${CY})`);
    if (reduce) return;

    let visible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((en) => { visible = en[0].isIntersecting; }, { threshold: 0 }).observe(el);
    }
    let t = Math.random() * 100;
    let cycle = AMORPH - FIRST_AMORPH;
    let ang = 35;
    let px = 0;
    let py = 0;
    // Each SVG write re-renders the filtered stone, so the shape and rim redraw at the blob
    // knob's rate while the spring, the cycle and the drift run every frame.
    const due = paced(knobs.blob.fps);
    tasks.push((dt, now) => {
      if (!visible) return;
      t += dt;
      cycle = (cycle + dt) % (PERIOD * SHAPES.length);
      const k = formed(cycle % PERIOD);
      // Layout reads come before this frame's writes so neither forces a synchronous layout.
      const r = el.getBoundingClientRect();
      const sy = scrollY;
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const live = fine && pointer.moved;

      // The ring reaches toward the pointer (a bulge outside the rim, a dent inside it),
      // fading with the pointer's distance from the rim and eased to HELD_PULL of it while a
      // shape is formed. A spring carries each point to its target and back.
      let pa = 0;
      let pull = 0;
      if (live) {
        const sx = box.x + (pointer.x - r.left) / r.width * box.width;
        const sy = box.y + (pointer.y - r.top) / r.height * box.height;
        const pd = Math.hypot(sx - CX, sy - CY);
        pa = Math.atan2(sy - CY, sx - CX);
        pull = clamp(pd - R, -PULL * R, PULL * R) * Math.max(0, 1 - Math.abs(pd - R) / (1.6 * R)) * held(HELD_PULL, k);
      }
      for (let i = 0; i < N; i++) {
        const da = Math.abs((((i / N) * TAU - pa + 3 * Math.PI) % TAU) - Math.PI);
        const target = pull * Math.exp(-((da / SPREAD) ** 2));
        vel[i] = (vel[i] + (target - reach[i]) * 90 * dt) * Math.exp(-9 * dt);
        reach[i] += vel[i] * dt;
      }

      let target = 35 + t * 6;
      if (live) target = Math.atan2(pointer.y - cy, pointer.x - cx) * 180 / Math.PI + 45;
      const diff = ((target - ang + 540) % 360) - 180;
      ang += diff * 0.06;
      if (due(now)) {
        draw(t, k, SHAPES[Math.floor(cycle / PERIOD)]);
        grad.setAttribute('gradientTransform', `rotate(${ang.toFixed(1)} ${CX} ${CY})`);
      }

      // Parallax with pointer and scroll, plus a lean toward a pointer close to the mass.
      let tx = 0;
      let ty = sy * 0.12;
      if (live) {
        const dx = pointer.x - cx;
        const dy = pointer.y - cy;
        const lean = Math.max(0, 1 - Math.hypot(dx, dy) / r.width) * held(HELD_PULL, k) * 0.06;
        tx = (pointer.x / innerWidth - 0.5) * 24 + dx * lean;
        ty += (pointer.y / innerHeight - 0.5) * 16 + dy * lean;
      }
      px = lerp(px, tx, 0.05);
      py = lerp(py, ty, 0.08);
      el.style.transform = `translate(calc(-50% + ${px.toFixed(1)}px), calc(-52% + ${py.toFixed(1)}px))`;
    });
  }

  $$('[data-mass]').forEach(mount);
})();

// OddMass home hero: the giant letters (sheen sweep, width and weight axes under the
// pointer, animated grain, width on scroll, depth of field) and the dust field. Runs after
// the shared block and shares its pointer, task list and fit() through window.OM.
(() => {
  'use strict';

  const { knobs, paced, pointer, tasks, reduce, fine, clamp, lerp, fit, intro } = window.OM;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const hero = $('[data-hero]');
  if (!hero) return;

  let heroVisible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((en) => { heroVisible = en[0].isIntersecting; }, { threshold: 0 }).observe(hero);
  }

  // Each letter becomes a span with its own transform, width and weight axes (--lw, --lg)
  // and a holographic clone (::after) whose opacity is --s; --i staggers its intro rise.
  // Screen readers read the heading's label instead.
  function splitLetters(h1) {
    const letters = [];
    h1.setAttribute('aria-label', h1.textContent.replace(/\s+/g, ' ').trim());
    $$('.hero__line', h1).forEach((line, li) => {
      const text = line.textContent;
      line.textContent = '';
      line.setAttribute('aria-hidden', 'true');
      for (const ch of text) {
        const s = document.createElement('span');
        s.className = 'ltr';
        s.dataset.ch = ch;
        s.style.setProperty('--i', letters.length);
        s.textContent = ch;
        line.append(s);
        letters.push({ el: s, line: li, y: 0, s: 0, w: 0, ty: 0, ts: 0, tw: 0, delta: 0, set: '', lens: '' });
      }
    });
    return letters;
  }

  // Depth of field: each letter stands at its own depth, -1 far to 1 near, in reading order
  // (O D D, M A S S), and a focal plane racks through them once every RACK seconds and back.
  // Off the plane a letter softens (blur up to the focusBlur knob, in em) and dims; near ones scale
  // up a touch. A zero knob never writes --bl, so the CSS filter keeps its blur at 0em.
  const DEPTH = [-0.3, 0.7, -0.9, 0.9, -0.45, 0.25, -1];
  const FOCUS_BLUR = knobs.letters.focusBlur;
  const RACK = 8;
  function focus(l, i, plane, strength) {
    const z = DEPTH[i % DEPTH.length];
    const off = Math.min(Math.abs(z - plane) / 1.3, 1);
    const soft = off * off * (3 - 2 * off) * strength;
    const lens = `${(FOCUS_BLUR * soft).toFixed(4)}em|${(1 - 0.14 * soft).toFixed(3)}|${(1 + 0.03 * z).toFixed(3)}`;
    if (lens === l.lens) return;
    l.lens = lens;
    const [bl, br, zs] = lens.split('|');
    if (FOCUS_BLUR) l.el.style.setProperty('--bl', bl);
    l.el.style.setProperty('--br', br);
    l.el.style.setProperty('--z', zs);
  }

  // Letter axes run on one scalar v per letter: wdth = base + 13v, wght = 800 + 60v, so
  // v = 1 is the hot state (125 / 860) measured at fit time. Near the pointer v rises,
  // everywhere else it dips a touch below zero so the word breathes rather than grows.
  function letters() {
    const h1 = $('[data-letters]');
    if (!h1) return;
    const ls = splitLetters(h1);
    const n = ls.length;
    const lines = $$('.hero__line', h1);
    h1.classList.add('is-split');

    // Sizes are read here only: each letter's growth to the hot state and each line's
    // spare room let the frame loop bound the line width without touching layout.
    let room = [];
    const refit = () => {
      ls.forEach((l) => { l.el.style.setProperty('--lw', ''); l.el.style.setProperty('--lg', ''); l.set = ''; });
      fit(h1, lines, 1.02);
      const rest = ls.map((l) => l.el.getBoundingClientRect().width);
      ls.forEach((l) => { l.el.style.setProperty('--lw', '125'); l.el.style.setProperty('--lg', '860'); });
      ls.forEach((l, i) => { l.delta = l.el.getBoundingClientRect().width - rest[i]; });
      ls.forEach((l) => { l.el.style.setProperty('--lw', ''); l.el.style.setProperty('--lg', ''); });
      room = lines.map((line) => h1.clientWidth - line.scrollWidth);
    };
    refit();
    document.fonts.ready.then(refit);
    addEventListener('resize', refit, { passive: true });
    // Reduced motion holds one focus on the middle depth, the softest letters gently soft.
    if (reduce) {
      ls.forEach((l, i) => focus(l, i, 0.1, 0.7));
      return;
    }

    // The load sweep waits for the intro, so the letters catch light as they land.
    let sweepStart = Infinity;
    let lastSweep = performance.now();
    intro.then(() => { sweepStart = performance.now() + 300; lastSweep = sweepStart; });
    const grainDue = paced(knobs.letters.grainFps);
    const due = paced(knobs.letters.fps);
    let owed = 0;
    const rects = () => ls.map((l) => l.el.getBoundingClientRect());
    let rs = rects();
    let rsAt = 0;
    const k = new Float32Array(n);
    let rackT = 0;
    let plane = 0;

    tasks.push((frameDt, now) => {
      if (!heroVisible) return;

      // Grain: the noise layer jumps to a random offset on its own clock, like film.
      if (grainDue(now)) {
        h1.style.setProperty('--gx', `${Math.floor(Math.random() * 180)}px`);
        h1.style.setProperty('--gy', `${Math.floor(Math.random() * 180)}px`);
      }

      // The letters update at their knob's rate on the time since their last update, and each
      // easing is per 60th of a second, so a lower rate keeps the same speed.
      owed += frameDt;
      if (!due(now)) return;
      const dt = owed;
      owed = 0;
      const ease = (perFrame) => 1 - (1 - perFrame) ** (dt * 60);
      if (now - rsAt > 250) { rs = rects(); rsAt = now; }

      // The sheen sweeps left to right on load, then again every eight idle seconds
      // so a phone with no pointer still sees the letters catch light.
      const idle = now - pointer.at > 4000;
      if (idle && now - lastSweep > 8000) { sweepStart = now; lastSweep = now; }
      const sp = (now - sweepStart) / 1400;
      const live = fine && pointer.moved;
      // The focal plane racks on its own; a pointer resting on a letter pulls focus to that letter.
      rackT += dt;
      let target = -Math.cos(rackT / RACK * Math.PI * 2) * 1.05;
      let nearest = Infinity;

      // k is a slow traveling wave that always runs, so the word keeps breathing, with each
      // letter's share of the pointer (soft falloff) layered on top up to the full swell.
      let kbar = 0;
      for (let i = 0; i < n; i++) {
        const l = ls[i];
        const r = rs[i];
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        let sheen = 0;
        if (sp >= 0 && sp <= 1.4) {
          const pos = sp * 1.4 - 0.2;
          sheen = Math.max(0, 1 - Math.abs(i / n - pos) * 4);
        }
        // The pull is vertical only: widths reflow the line, so letters can never cross.
        const wave = 0.2 + 0.2 * Math.sin(now / 1500 + i * 0.8);
        k[i] = wave;
        l.ty = 0;
        if (live) {
          const dy = pointer.y - cy;
          const d = Math.hypot(pointer.x - cx, dy);
          if (!pointer.gone && d < r.height && d < nearest) { nearest = d; target = DEPTH[i % DEPTH.length]; }
          const reach = Math.max(260, r.height * 1.6);
          const pull = d < reach ? (1 - d / reach) : 0;
          k[i] = wave + (1 - wave) * pull * pull;
          l.ty = dy * pull * 0.2;
          sheen = Math.max(sheen, pull * pull);
        }
        l.ts = sheen;
        kbar += k[i] / n;
      }

      // Per line, the projected growth is clamped to the room measured at fit, so the
      // widest line never overflows the wrap even with the pointer on its widest glyph.
      for (let i = 0; i < n; i++) ls[i].tw = 1.3 * (k[i] - kbar);
      lines.forEach((line, li) => {
        let g = 0;
        let sum = 0;
        ls.forEach((l) => { if (l.line === li) { g += l.delta * l.tw; sum += l.delta; } });
        if (g <= room[li]) return;
        const shift = (g - room[li]) / sum;
        ls.forEach((l) => { if (l.line === li) l.tw -= shift; });
      });

      // Width axis: the whole word pulls narrow as the hero scrolls away.
      const base = 112 - clamp(scrollY / innerHeight, 0, 1) * 34;
      plane = lerp(plane, target, ease(0.035));
      const e10 = ease(0.1);
      const e14 = ease(0.14);
      for (let i = 0; i < n; i++) {
        const l = ls[i];
        focus(l, i, plane, 1);
        l.y = lerp(l.y, l.ty, e10);
        l.s = lerp(l.s, l.ts, e14);
        l.w = lerp(l.w, l.tw, e10);
        l.el.style.setProperty('--y', `${l.y.toFixed(2)}px`);
        l.el.style.setProperty('--s', l.s.toFixed(3));
        const set = `${clamp(base + 13 * l.w, 75, 125).toFixed(1)}|${Math.round(clamp(800 + 60 * l.w, 200, 900))}`;
        if (set === l.set) continue;
        l.set = set;
        const [wdth, wght] = set.split('|');
        l.el.style.setProperty('--lw', wdth);
        l.el.style.setProperty('--lg', wght);
      }
    });
  }

  // Dust: a modest particle field on a canvas with three depths of parallax.
  function dust() {
    const canvas = $('[data-dust]');
    if (!canvas || reduce) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    let W = 0;
    let H = 0;
    const N = innerWidth < 700 ? 60 : 120;
    const ps = [];
    const size = () => {
      W = hero.clientWidth;
      H = hero.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    addEventListener('resize', size, { passive: true });
    for (let i = 0; i < N; i++) {
      const z = Math.random();
      ps.push({
        x: Math.random() * W,
        y: Math.random() * H,
        z,
        r: 0.5 + z * 1.4,
        vx: (Math.random() - 0.5) * 6 * (0.3 + z),
        vy: -(2 + Math.random() * 6) * (0.3 + z),
        a: 0.15 + Math.random() * 0.45,
        ph: Math.random() * Math.PI * 2,
        hue: Math.random() < 0.25,
      });
    }
    let ox = 0;
    let oy = 0;
    tasks.push((dt, now) => {
      if (!heroVisible || document.hidden) return;
      const tx = fine && pointer.moved ? (pointer.x / innerWidth - 0.5) * 30 : 0;
      const ty = fine && pointer.moved ? (pointer.y / innerHeight - 0.5) * 20 : 0;
      ox = lerp(ox, tx, 0.04);
      oy = lerp(oy, ty, 0.04);
      ctx.clearRect(0, 0, W, H);
      for (const p of ps) {
        p.x += (p.vx + Math.sin(now / 1800 + p.ph) * 4) * dt;
        p.y += p.vy * dt;
        if (p.y < -4) { p.y = H + 4; p.x = Math.random() * W; }
        if (p.x < -4) p.x = W + 4;
        if (p.x > W + 4) p.x = -4;
        const tw = 0.7 + 0.3 * Math.sin(now / 700 + p.ph * 3);
        ctx.globalAlpha = p.a * tw;
        ctx.fillStyle = p.hue ? '#cbd6ff' : '#d8d4cc';
        ctx.beginPath();
        ctx.arc(p.x + ox * p.z, p.y + oy * p.z, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    });
  }

  letters();
  dust();
})();

// OddMass home sky: the WebGL layer behind the hero letters and the stone. A deep starfield drifts in
// three depths and the stone bends it like a lens (arcs, a slight RGB split, no drawn rings); iri nebula
// fog fills the far sky and fades to nothing near the stone. The pointer moves none of the sky. Draws in
// the shared frame loop through window.OM; without WebGL2 or with the sky knob off, the hero stays void.
(() => {
  'use strict';

  const { knobs, paced, pointer, tasks, reduce, fine, clamp, lerp, intro } = window.OM;
  const $ = (s, r = document) => r.querySelector(s);
  const hero = $('[data-hero]');
  const canvas = $('[data-sky]');
  const massEl = $('[data-mass]');
  if (!hero || !canvas) return;
  const gl = knobs.sky.on && canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' });
  // No WebGL2 is an expected browser condition: the canvas stays empty over the void hero.
  if (!gl) return;

  const INTRO_MS = 1800;
  // The bend ramp is timed from BEND_START_MS after the intro starts (negative: already under way
  // as the sky fades in), then eases in over BEND_MS.
  const BEND_START_MS = -1000;
  const BEND_MS = 4500;
  const STILL_T = 21;
  const smooth = (p) => p * p * (3 - 2 * p);
  const smoother = (p) => p * p * p * (p * (6 * p - 15) + 10);

  const VS = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

  // Coordinates are CSS px from the hero's top left. finish() dims behind the copy, holds highlights
  // down behind the title (the letters keep 3:1), fades with the intro and adds grain.
  const FS = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uSize;
uniform float uTime;
uniform float uIntro;
uniform float uBend;
uniform float uScroll;
uniform float uMobile;
uniform vec3 uMass;
uniform vec4 uCopyA;
uniform vec4 uCopyB;
uniform vec4 uTitle;
out vec4 outColor;
const vec3 VOID = vec3(0.027, 0.027, 0.039);
const float LENS = 1.3;
const float DISP = 0.028;
const float FOG = 0.68;
const float FOG_SAT = 0.85;
const float CLEAR_MIN = 0.02;
const float CLEAR_IN = 1.3;
const float CLEAR_OUT = 3.4;
vec2 cssPos() { vec2 f = gl_FragCoord.xy * uSize / uRes; return vec2(f.x, uSize.y - f.y); }
float hash(vec2 p) { vec3 q = fract(p.xyx * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 hash2(vec2 p) { vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0; float a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; }
  return s;
}
// The site's five iri stops cycling over x, pushed away from gray so they hold their hue on black.
vec3 vivid(float x) {
  vec3 c[6] = vec3[6](vec3(0.851, 0.765, 1.0), vec3(0.718, 0.831, 1.0), vec3(0.706, 0.941, 0.894), vec3(1.0, 0.941, 0.761), vec3(1.0, 0.784, 0.776), vec3(0.851, 0.765, 1.0));
  float t = fract(x) * 5.0; int i = int(t);
  vec3 v = mix(c[i], c[i + 1], smoothstep(0.0, 1.0, t - float(i)));
  return clamp(mix(vec3(dot(v, vec3(0.299, 0.587, 0.114))), v, 2.6), 0.0, 1.0);
}
float boxDist(vec2 p, vec4 b) { vec2 d = abs(p - (b.xy + b.zw) * 0.5) - (b.zw - b.xy) * 0.5; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
vec3 finish(vec3 c, vec2 p) {
  c *= mix(0.16, 1.0, smoothstep(-20.0, 110.0, min(boxDist(p, uCopyA), boxDist(p, uCopyB)))) * uIntro;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c *= mix(1.0, min(1.0, 0.24 / max(l, 1e-4)), 1.0 - smoothstep(-30.0, 80.0, boxDist(p, uTitle)));
  c += (hash(p * 1.37 + floor(uTime * 12.0) * 19.0) - 0.5) * (0.012 + 0.08 * c);
  return VOID + max(c, 0.0);
}
// One candidate star per cell, kept off the cell edge so only its own cell is read.
vec3 stars(vec2 q, float cell, float density, float seed) {
  vec2 g = q / cell; vec2 id = floor(g); vec2 f = fract(g);
  float b = hash(id + seed * 7.13);
  float on = step(1.0 - density, hash(id * 1.71 + seed));
  vec2 c = 0.22 + 0.56 * hash2(id + seed);
  float d = length((f - c) * cell);
  float r = mix(0.45, 1.5, b * b * b);
  float tw = 0.7 + 0.3 * sin(uTime * (0.8 + 2.5 * b) + b * 50.0);
  vec3 tint = mix(vec3(0.78, 0.84, 1.0), vec3(1.0, 0.9, 0.82), hash(id + seed * 3.3));
  return tint * on * exp(-d * d / (r * r)) * (0.3 + 1.1 * b * b) * tw;
}
vec3 field(vec2 q) {
  return stars(q + vec2(uTime * 6.0, -uScroll * 60.0), 7.0, 0.06, 1.0) * 0.6
    + stars(q + vec2(uTime * 11.0, -uScroll * 140.0), 13.0, 0.09, 2.0) * 0.9
    + stars(q + vec2(uTime * 18.0, -uScroll * 240.0), 29.0, 0.1, 3.0) * 1.25;
}
// Domain-warped fog: rgb is the lit fog in iri color, a its density.
vec2 warp(vec2 q, float t) { return vec2(fbm(q + vec2(0.0, t)), fbm(q + vec2(5.2, 1.3 - t))); }
vec4 nebula(vec2 p) {
  float k = 1.0 / mix(560.0, 340.0, uMobile);
  float t = uTime * 0.035;
  vec2 q = (p + vec2(0.0, uScroll * 220.0)) * k + vec2(t * 0.6, 0.0);
  vec2 w1 = warp(q, t);
  vec2 w2 = warp(q + 2.4 * w1 + vec2(1.7, 9.2), t * 1.3);
  float dense = smoothstep(0.42, 0.9, fbm(q + 2.8 * w2));
  dense *= dense;
  float cut = 1.0 - 0.85 * smoothstep(0.5, 0.72, fbm(q * 2.3 + 3.1 * w1 + vec2(8.3, 2.8)));
  vec3 col = vivid(w2.x * 2.6 + w1.y * 1.2 + t * 0.4) * dense * cut * 0.8;
  col += vivid(w1.x + 0.3) * pow(dense, 3.0) * 0.5 * cut;
  return vec4(col, dense);
}
void main() {
  vec2 p = cssPos();
  vec2 th = p - uMass.xy;
  float r = max(length(th), 1.0);
  // The stone bends the stars as a point mass (beta = theta - thetaE^2 / theta); near the bend each
  // color channel bends a touch differently, which splits the arcs into a faint RGB fringe.
  float thE = uMass.z * (LENS + 0.03 * sin(uTime * 0.7)) * uBend * (1.0 - 0.25 * uScroll);
  float near = exp(-max(r - thE, 0.0) / (0.3 * uMass.z));
  vec3 col = field(uMass.xy + th - th * thE * thE / (r * r + 400.0));
  // The split costs two more star lookups, so it waits until the bend has begun.
  if (near > 0.06 && uBend > 0.01) {
    float eR = thE * (1.0 - DISP * near);
    float eB = thE * (1.0 + DISP * near);
    col.r = field(uMass.xy + th - th * eR * eR / (r * r + 400.0)).r;
    col.b = field(uMass.xy + th - th * eB * eB / (r * r + 400.0)).b;
  }
  // The fog is not bent, so it never gathers into an arc around the stone.
  vec4 neb = nebula(p);
  float l = dot(neb.rgb, vec3(0.2126, 0.7152, 0.0722));
  vec3 fog = neb.rgb + (vec3(l) - neb.rgb) * (1.0 - FOG_SAT);
  // The fog's color is all but gone inside the old ring radius and eases back in far from the stone.
  col += fog * FOG * (1.0 - (1.0 - CLEAR_MIN) * (1.0 - smoothstep(CLEAR_IN, CLEAR_OUT, r / uMass.z)));
  outColor = vec4(finish(col, p), 1.0);
}
`;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(`sky shader: ${gl.getShaderInfoLog(sh)}`);
    return sh;
  }
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(`sky link: ${gl.getProgramInfoLog(prog)}`);
  const u = {};
  ['uRes', 'uSize', 'uTime', 'uIntro', 'uBend', 'uScroll', 'uMobile', 'uMass', 'uCopyA', 'uCopyB', 'uTitle'].forEach((n) => { u[n] = gl.getUniformLocation(prog, n); });
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  gl.useProgram(prog);

  let t = 0;
  let introAmt = 0;
  let bend = 0;
  let scroll = 0;
  let w = 0;
  let h = 0;
  let massSize = 0;
  let mpx = 0;
  let mpy = 0;
  let copyA = [0, 0, 0, 0];
  let copyB = [0, 0, 0, 0];
  let title = [0, 0, 0, 0];
  const box = (el, hr) => {
    if (!el) return [0, 0, 0, 0];
    const r = el.getBoundingClientRect();
    return [r.left - hr.left, r.top - hr.top, r.right - hr.left, r.bottom - hr.top];
  };
  // The copy and title boxes are read once the intro has settled (its rise is a translate) and on resize.
  const measure = () => {
    const hr = hero.getBoundingClientRect();
    copyA = box($('.hero__sub > div:first-child', hero), hr);
    copyB = box($('.hero__sub-right', hero), hr);
    title = box($('.hero__title', hero), hr);
  };
  const size = () => {
    w = hero.clientWidth;
    h = hero.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, knobs.sky.maxDpr) * knobs.sky.scale;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    massSize = massEl ? massEl.offsetWidth : Math.min(w, h) * 0.8;
    measure();
  };
  // The stone's center follows the stone mass's own parallax (same targets and easing), so the bend and the
  // fog's clearing stay on the stone without reading its transform back from layout.
  const track = () => {
    const live = fine && pointer.moved;
    mpx = lerp(mpx, live ? (pointer.x / innerWidth - 0.5) * 24 : 0, 0.05);
    mpy = lerp(mpy, scrollY * 0.12 + (live ? (pointer.y / innerHeight - 0.5) * 16 : 0), 0.08);
  };
  const draw = () => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.uRes, canvas.width, canvas.height);
    gl.uniform2f(u.uSize, w, h);
    gl.uniform1f(u.uTime, t);
    gl.uniform1f(u.uIntro, introAmt);
    gl.uniform1f(u.uBend, bend);
    gl.uniform1f(u.uScroll, scroll);
    gl.uniform1f(u.uMobile, innerWidth < 700 ? 1 : 0);
    gl.uniform3f(u.uMass, w / 2 + mpx, h / 2 - 0.02 * massSize + mpy, massSize * 230 / 760);
    gl.uniform4f(u.uCopyA, ...copyA);
    gl.uniform4f(u.uCopyB, ...copyB);
    gl.uniform4f(u.uTitle, ...title);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  size();

  if (reduce) {
    t = STILL_T;
    introAmt = 1;
    bend = 1;
    const still = () => { size(); draw(); };
    intro.then(still);
    still();
    addEventListener('resize', still, { passive: true });
    return;
  }

  addEventListener('resize', () => { size(); draw(); }, { passive: true });
  let introAt = Infinity;
  intro.then(() => {
    introAt = performance.now();
    setTimeout(measure, 1300);
  });
  let visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((en) => { visible = en[0].isIntersecting; }, { threshold: 0 }).observe(hero);
  }
  // The clocks and the stone tracking run every frame; only the draw waits for the sky knob's rate.
  const due = paced(knobs.sky.fps);
  tasks.push((dt, now) => {
    if (!visible || document.hidden) return;
    t += dt;
    introAmt = smooth(clamp((now - introAt) / INTRO_MS, 0, 1));
    bend = smoother(clamp((now - introAt - BEND_START_MS) / BEND_MS, 0, 1));
    scroll = lerp(scroll, clamp(scrollY / Math.max(h, 1), 0, 1), 0.1);
    track();
    if (due(now)) draw();
  });
})();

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
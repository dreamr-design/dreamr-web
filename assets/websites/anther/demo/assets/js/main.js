// Anther Flower Studio: menu, stem index, billing toggle, reveals.
document.documentElement.classList.add('js');

function initMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('span').textContent = open ? '×' : '+';
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
  });
}

// The market report: each stem button shows its photo.
function initStems() {
  const buttons = document.querySelectorAll('.stem');
  const photos = document.querySelectorAll('.market__photo img');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      photos.forEach((img) => img.classList.toggle('is-active', img.dataset.stem === btn.dataset.stem));
    });
  });
}

// Pricing: weekly or fortnightly swaps each price from its data attributes.
function initBilling() {
  const buttons = document.querySelectorAll('[data-billing]');
  const prices = document.querySelectorAll('[data-weekly]');
  const note = document.getElementById('billing-note');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.billing;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      prices.forEach((el) => { el.textContent = el.dataset[mode]; });
      document.querySelectorAll('[data-cadence]').forEach((el) => {
        el.textContent = mode === 'weekly' ? 'per delivery, every Wednesday' : 'per delivery, every other Wednesday';
      });
      if (note) note.textContent = mode === 'weekly'
        ? 'Weekly: a new arrangement every Wednesday.'
        : 'Fortnightly: the same box every other Wednesday, priced per delivery.';
    });
  });
}

function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach((el) => io.observe(el));
}

initMenu();
initStems();
initBilling();
initReveal();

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
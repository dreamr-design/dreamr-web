// Otterlight Dental Studio: mobile menu, billing toggle, calm menu counter, gentle reveals.
document.documentElement.classList.add('js');

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
});
window.matchMedia('(min-width: 900px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

// Billing toggle (pricing page)
const billingButtons = document.querySelectorAll('[data-billing]');
billingButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const cycle = button.dataset.billing;
    billingButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    document.querySelectorAll('[data-monthly]').forEach((el) => { el.textContent = el.dataset[cycle]; });
  });
});

// Calm menu counter (home page)
const calm = document.querySelector('.calm__panel');
if (calm) {
  const out = calm.querySelector('output');
  const label = calm.querySelector('[data-count-label]');
  const update = () => {
    const n = calm.querySelectorAll('input:checked').length;
    out.textContent = n;
    label.textContent = n === 1 ? 'comfort picked for your first visit' : 'comforts picked for your first visit';
  };
  calm.addEventListener('change', update);
  update();
}

// Reveal on scroll; everything shows at once when motion is reduced
const reveals = document.querySelectorAll('.reveal');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduced || !('IntersectionObserver' in window)) {
  reveals.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  reveals.forEach((el) => io.observe(el));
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
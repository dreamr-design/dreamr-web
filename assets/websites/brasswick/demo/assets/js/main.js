// Brasswick Roasting Co.: mobile menu, grind picker, bag and checkout lines, roast-log draw-in.
document.documentElement.classList.add('js');

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
}

toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    toggle.focus();
  }
});
window.matchMedia('(min-width: 1081px)').addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});

// Grind picker: the sticker, the recipe strip and the brew guide each show the part for the picked grind.
const grinds = [...document.querySelectorAll('.grind input')];

function showGrind() {
  const picked = grinds.find((input) => input.checked);
  document.querySelectorAll('[data-grind]').forEach((part) => {
    part.hidden = part.dataset.grind !== picked.value;
  });
}

if (grinds.length) {
  grinds.forEach((input) => input.addEventListener('change', showGrind));
  // A browser may restore an earlier pick on reload, so the parts follow it from the start
  showGrind();
}

// Add to bag: one more on the pouch in the header, and a line saying how it will be packed
document.querySelectorAll('[data-add-to-bag]').forEach((button) => button.addEventListener('click', () => {
  const picked = grinds.find((input) => input.checked);
  document.querySelectorAll('[data-bag-count]').forEach((count) => {
    count.textContent = String(Number(count.textContent) + 1);
  });
  document.querySelector('[data-add-status]').textContent = `${button.dataset.productName}, ${picked.dataset.says}, is in your bag. We roast it Monday.`;
}));

// Checkout: the static cart has no payment step of its own, so it says where one goes
document.querySelectorAll('[data-checkout]').forEach((button) => button.addEventListener('click', () => {
  document.querySelector('[data-checkout-status]').textContent = 'Checkout opens here once the shop is connected to a store. Nothing has been charged.';
}));

// Roast log: draw the curve once it scrolls into view.
const log = document.querySelector('.log');

if (log) {
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    log.classList.add('is-drawn');
    observer.disconnect();
  }, { threshold: 0.3 });
  observer.observe(log);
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
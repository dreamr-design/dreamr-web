// Merrow & Lisle: the mobile menu and the fee display toggle.
document.documentElement.classList.add('js');

// Mobile menu: the button opens and closes the nav panel; Escape closes it.
const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');

function setMenu(open) {
  header.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}

if (menuButton) {
  menuButton.addEventListener('click', () => setMenu(!header.classList.contains('is-open')));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.classList.contains('is-open')) {
      setMenu(false);
      menuButton.focus();
    }
  });
}

// Fee toggle (fees page): swaps every price between its rate and its amount on a sample sale.
const feeButtons = document.querySelectorAll('[data-fee-view]');

feeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const view = button.dataset.feeView;
    feeButtons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
    document.querySelectorAll('[data-rate]').forEach((price) => {
      price.textContent = view === 'sample' ? price.dataset.sample : price.dataset.rate;
    });
    document.querySelectorAll('[data-unit-rate]').forEach((unit) => {
      unit.textContent = view === 'sample' ? unit.dataset.unitSample : unit.dataset.unitRate;
    });
  });
});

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
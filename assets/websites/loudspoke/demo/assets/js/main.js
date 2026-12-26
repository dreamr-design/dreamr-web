// Loudspoke theme behavior: mobile menu, header state, scroll reveals, billing toggle.
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  // Mobile menu
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    const label = toggle.querySelector('.menu-label');
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      label.textContent = open ? 'Close' : 'Menu';
      nav.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia('(min-width: 861px)').addEventListener('change', (mq) => {
      if (mq.matches) setOpen(false);
    });
  }

  // Header border once the page scrolls
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  // Pricing: monthly retainer vs 6-month commitment
  const billing = document.querySelector('.billing');
  if (billing) {
    const buttons = billing.querySelectorAll('button');
    const prices = document.querySelectorAll('[data-monthly]');
    const notes = document.querySelectorAll('[data-note-monthly]');
    const apply = (mode) => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
      prices.forEach((el) => { el.textContent = el.dataset[mode]; });
      notes.forEach((el) => { el.textContent = mode === 'committed' ? el.dataset.noteCommitted : el.dataset.noteMonthly; });
    };
    buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.mode)));
  }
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
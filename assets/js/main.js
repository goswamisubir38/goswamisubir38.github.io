const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const header = $('[data-header]');
const progress = $('[data-progress]');
const backTop = $('[data-back-top]');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function onScroll() {
  const root = document.documentElement;
  const max = Math.max(root.scrollHeight - root.clientHeight, 1);
  const percentage = (root.scrollTop / max) * 100;
  if (progress) progress.style.width = `${percentage}%`;
  if (header) header.classList.toggle('scrolled', root.scrollTop > 40);
  if (backTop) backTop.classList.toggle('show', root.scrollTop > 600);
}

document.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const toggle = $('[data-menu-toggle]');
const nav = $('[data-site-nav]');

function closeMenu() {
  if (!toggle || !nav) return;
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open navigation');
}

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });

  $$('.nav-link,.nav-cta', nav).forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', (event) => {
    if (!nav.classList.contains('open')) return;
    if (!header.contains(event.target)) closeMenu();
  });
}

if (backTop) {
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

$$('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const revealTargets = $$('.reveal,.card,.bento,.service-card,.case-card,.blog-card,.venture-detail,.quote-panel,.download-card');
if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
  revealTargets.forEach((element) => observer.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add('visible'));
}

const diagnostic = $('[data-diagnostic]');
if (diagnostic) {
  const inputs = $$('input[type="range"]', diagnostic);
  const score = $('[data-score]', diagnostic);
  const copy = $('[data-score-copy]', diagnostic);
  function calculateScore() {
    const total = inputs.reduce((sum, input) => sum + Number(input.value), 0) * 2.5;
    if (score) score.textContent = Math.round(total);
    if (copy) {
      copy.textContent = total < 35
        ? 'Your marketing is probably activity-heavy. Start with clarity, tracking and sales alignment.'
        : total < 70
          ? 'Your system has useful pieces, but the commercial connection needs sharper alignment.'
          : 'You have strong growth system signals. The next step is optimisation, scale and better feedback loops.';
    }
  }
  inputs.forEach((input) => input.addEventListener('input', calculateScore));
  calculateScore();
}

const filterGroup = $('[data-filter-group]');
const filterItems = $('[data-filter-items]');
if (filterGroup && filterItems) {
  $$('button', filterGroup).forEach((button) => {
    button.addEventListener('click', () => {
      const activeFilter = button.dataset.filter;
      $$('button', filterGroup).forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      $$('[data-category]', filterItems).forEach((item) => {
        const visible = activeFilter === 'all' || item.dataset.category === activeFilter;
        item.hidden = !visible;
        item.style.display = visible ? 'block' : 'none';
      });
    });
  });
}

const search = $('[data-blog-search]');
const grid = $('[data-blog-grid]');
if (search && grid) {
  search.addEventListener('input', () => {
    const query = search.value.toLowerCase().trim();
    $$('[data-blog]', grid).forEach((card) => {
      const visible = card.dataset.blog.includes(query);
      card.hidden = !visible;
      card.style.display = visible ? 'block' : 'none';
    });
  });
}

const tabs = $('[data-tabs]');
if (tabs) {
  $$('[data-tab]', tabs).forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.tab;
      $$('[data-tab]', tabs).forEach((item) => {
        item.classList.toggle('active', item === button);
        item.setAttribute('aria-selected', item === button ? 'true' : 'false');
      });
      $$('.tab-panel', tabs).forEach((panel) => {
        panel.classList.toggle('active', panel.id === id);
        panel.hidden = panel.id !== id;
      });
    });
  });
}

$$('form').forEach((form) => {
  const status = document.createElement('p');
  status.className = 'form-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  status.hidden = true;
  form.appendChild(status);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const required = $$('[required]', form);
    let firstInvalid = null;

    $$('.field-error', form).forEach((error) => error.remove());
    required.forEach((field) => field.classList.remove('input-error'));

    required.forEach((field) => {
      if (!field.checkValidity()) {
        firstInvalid = firstInvalid || field;
        field.classList.add('input-error');
        const error = document.createElement('span');
        error.className = 'field-error';
        error.textContent = field.type === 'email' ? 'Enter a valid email address.' : 'This field is required.';
        field.insertAdjacentElement('afterend', error);
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      status.hidden = false;
      status.textContent = 'Please fix the highlighted field before submitting.';
      return;
    }

    const button = form.querySelector('button[type="submit"]');
    if (button) {
      const old = button.textContent;
      button.disabled = true;
      button.textContent = 'Saving demo request...';
      setTimeout(() => {
        button.disabled = false;
        button.textContent = old;
        status.hidden = false;
        status.textContent = 'Saved as front-end demo. Connect the form to your CRM before launch.';
      }, 800);
    }
  });
});

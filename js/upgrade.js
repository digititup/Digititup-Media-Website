/* ============================================================================
   Digititup Media — Visual Upgrade Layer (v6)
   Scroll progress, cursor spotlight on section cards, scroll reveals and
   count-up stats. Content stays visible if this file fails to load.
   ============================================================================ */

(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  /* ---------- Scroll progress bar ---------- */
  function initScrollProgress() {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    let ticking = false;
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.setProperty('--scroll', p.toFixed(4));
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- Cursor spotlight on big section cards ---------- */
  function initSpotlight() {
    if (!finePointer) return;
    document.querySelectorAll('.vip-section-card, .dominate-container, .manifesto-box').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  const REVEAL_GROUPS = [
    // [selector for container, selector for children revealed in sequence]
    ['.hero-copy', ':scope > *'],
    ['.dominate-header', ':scope > *'],
    ['.vip-header-row', ':scope > *'],
    ['.vip-features-grid', ':scope > *'],
    ['.manifesto-box', ':scope > *'],
  ];

  const REVEAL_SINGLES = [
    '.platform-strip',
    '.kinetic-ticker-wrap',
    '.vip-section-card',
    '.dominate-container',
    '.site-footer .wrap',
  ];

  function initReveal() {
    if (reduceMotion || !('IntersectionObserver' in window)) return;

    const targets = new Set();
    REVEAL_SINGLES.forEach((sel) => document.querySelectorAll(sel).forEach((el) => targets.add(el)));
    REVEAL_GROUPS.forEach(([parentSel, childSel]) => {
      document.querySelectorAll(parentSel).forEach((parent) => {
        parent.querySelectorAll(childSel).forEach((child, i) => {
          child.style.setProperty('--fx-delay', `${Math.min(i, 6) * 90}ms`);
          targets.add(child);
        });
      });
    });

    const list = [...targets];

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });

    list.forEach((el) => { el.classList.add('fx-reveal'); io.observe(el); });
    document.documentElement.classList.add('fx-ready');

    // Anything already on screen at load reveals immediately
    requestAnimationFrame(() => {
      list.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-in');
      });
    });
  }

  /* ---------- Count-up for hero stats ---------- */
  function initCountUp() {
    const els = document.querySelectorAll('.hero-vip-stats .stat-val');
    if (!els.length || reduceMotion) return;

    els.forEach((el) => {
      const node = [...el.childNodes].find((n) => n.nodeType === 3 && /\d/.test(n.textContent));
      if (!node) return;
      const raw = node.textContent.trim();
      const target = parseFloat(raw);
      if (isNaN(target)) return;
      const decimals = (raw.split('.')[1] || '').length;
      const duration = 1600;
      const start = performance.now();
      node.textContent = (0).toFixed(decimals);

      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 4);
        node.textContent = (target * eased).toFixed(decimals);
        if (t < 1) requestAnimationFrame(tick);
        else node.textContent = raw;
      }
      requestAnimationFrame(tick);
    });
  }

  /* ---------- Header: sliding indicator + current-section highlight ---------- */
  function initNavIndicator() {
    const list = document.querySelector('.site-header .nav-links');
    if (!list) return;
    const links = [...list.querySelectorAll('a[href^="#"]')];
    const sections = links
      .map((a) => ({ a, el: document.querySelector(a.getAttribute('href')) }))
      .filter((s) => s.el);
    if (!links.length) return;

    const pill = document.createElement('span');
    pill.className = 'nav-indicator';
    pill.setAttribute('aria-hidden', 'true');
    list.appendChild(pill);
    list.classList.add('has-nav-indicator');

    let current = links.find((a) => a.classList.contains('active')) || links[0];

    function moveTo(a) {
      if (!a || !a.offsetWidth) { pill.style.opacity = '0'; return; }
      const listBox = list.getBoundingClientRect();
      const box = a.getBoundingClientRect();
      pill.style.width = `${box.width}px`;
      pill.style.transform = `translateX(${box.left - listBox.left}px)`;
      pill.classList.toggle('is-gold', a.classList.contains('vip-nav-link'));
      pill.style.opacity = '1';
    }

    function setCurrent(a) {
      if (a === current) return;
      links.forEach((l) => l.classList.toggle('active', l === a));
      links.forEach((l) => l.removeAttribute('aria-current'));
      a.setAttribute('aria-current', 'true');
      current = a;
      if (!list.matches(':hover')) moveTo(current);
    }

    links.forEach((a) => a.addEventListener('mouseenter', () => moveTo(a)));
    list.addEventListener('mouseleave', () => moveTo(current));

    let ticking = false;
    function spy() {
      ticking = false;
      const line = window.innerHeight * 0.4;
      let active = sections[0];
      sections.forEach((s) => { if (s.el.getBoundingClientRect().top <= line) active = s; });
      if (active) setCurrent(active.a);
    }
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(spy); }
    }, { passive: true });
    window.addEventListener('resize', () => moveTo(current));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moveTo(current));

    current.setAttribute('aria-current', 'true');
    moveTo(current);
    spy();
  }

  ready(() => {
    initNavIndicator();
    initScrollProgress();
    initSpotlight();
    initReveal();
    initCountUp();
  });
})();

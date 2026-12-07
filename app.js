(() => {
  // The page stays visible by default. Motion is a progressive enhancement.
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const runningAnimations = new Set();
  const elementAnimations = new WeakMap();
  const easing = 'cubic-bezier(0.16, 1, 0.3, 1)';

  function animateIn(element, { delay = 0, distance = 60, x = 0, scale = 1, duration = 1050 } = {}) {
    if (motionPreference.matches || typeof element.animate !== 'function') return;
    elementAnimations.get(element)?.cancel();
    const animation = element.animate(
      [
        { opacity: 0, translate: `${x}px ${distance}px`, scale },
        { opacity: 1, translate: '0 0', scale: 1 }
      ],
      { duration, delay, easing, fill: 'backwards' }
    );
    runningAnimations.add(animation);
    elementAnimations.set(element, animation);
    const cleanUp = () => {
      runningAnimations.delete(animation);
      if (elementAnimations.get(element) === animation) elementAnimations.delete(element);
    };
    animation.finished.then(cleanUp, cleanUp);
    return animation;
  }

  motionPreference.addEventListener('change', event => {
    if (event.matches) {
      runningAnimations.forEach(animation => animation.cancel());
      runningAnimations.clear();
    }
  });

  const tablist = document.querySelector('.demo-tabs');
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  let activeTab = null;
  let panelAnimation;
  function selectTab(selected, focus = false) {
    const changed = activeTab !== null && activeTab !== selected;
    panelAnimation?.cancel();
    tabs.forEach(tab => {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
    });
    if (changed) {
      panelAnimation = animateIn(document.getElementById(selected.getAttribute('aria-controls')), {
        distance: 12,
        x: tabs.indexOf(selected) > tabs.indexOf(activeTab) ? 28 : -28,
        duration: 480
      });
    }
    activeTab = selected;
    if (focus) selected.focus();
  }
  tabs.forEach(tab => {
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    tab.addEventListener('click', () => selectTab(tab));
  });
  tablist.addEventListener('keydown', event => {
    const current = tabs.indexOf(document.activeElement);
    if (current < 0) return;
    let next;
    if (event.key === 'ArrowRight') next = (current + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    selectTab(tabs[next], true);
  });
  selectTab(tabs[1]);
  tablist.hidden = false;

  if ('IntersectionObserver' in window) {
    const revealOptions = new WeakMap();
    const visibleElements = new WeakSet();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          visibleElements.delete(entry.target);
          return;
        }
        if (visibleElements.has(entry.target)) return;
        visibleElements.add(entry.target);
        const options = revealOptions.get(entry.target);
        if (!options.repeat) observer.unobserve(entry.target);
        // Keyboard navigation must never leave the focused control waiting to appear.
        if (!entry.target.contains(document.activeElement)) {
          animateIn(entry.target, options);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });

    function reveal(element, options = {}) {
      revealOptions.set(element, options);
      observer.observe(element);
    }

    const heroSequence = [
      ['.hero-label', 0],
      ['.hero h1', 70],
      ['.hero-description', 140],
      ['.hero-actions', 210],
      ['.preview-caption', 120],
      ['.preview-request', 190],
      ['.preview-connection', 270],
      ['.preview-result', 340],
      ['.preview-bottom', 410],
      ['.hero-baseline', 260]
    ];
    heroSequence.forEach(([selector, delay]) => {
      const element = document.querySelector(selector);
      const inFirstView = element.getBoundingClientRect().top < window.innerHeight;
      reveal(element, { delay: inFirstView ? delay : 0, distance: 40, duration: 1000 });
    });

    const sideDistance = window.innerWidth > 820 ? 72 : 0;
    document.querySelectorAll('.section-heading > *, .example-heading > *, .workshop-heading > *, .faq-heading > *').forEach((element, index) => {
      reveal(element, { x: index % 2 ? sideDistance : -sideDistance, distance: 40, repeat: true });
    });
    document.querySelectorAll('.service').forEach((element, index) => {
      reveal(element, { delay: window.innerWidth > 820 ? index * 150 : 0, distance: 84, scale: .96, repeat: true });
    });
    reveal(document.querySelector('.demo'), { distance: 80, scale: .96, duration: 1200, repeat: true });
    reveal(document.querySelector('.workshop-intro'), { x: -sideDistance, distance: 48, repeat: true });
    document.querySelectorAll('.workshop-detail > p, .workshop-detail > a').forEach(element => {
      reveal(element, { x: sideDistance, distance: 36, repeat: true });
    });
    document.querySelectorAll('.workshop-list > li').forEach((element, index) => {
      reveal(element, { x: sideDistance / 2, distance: 32, delay: index * 100, repeat: true });
    });
    document.querySelectorAll('.contact .eyebrow, .contact h2, .contact-bottom').forEach((element, index) => {
      reveal(element, { distance: 64, delay: index * 90, repeat: true });
    });

    document.querySelectorAll('.faq-list > details').forEach(element => {
      reveal(element, { distance: 36, repeat: true });
    });

    document.addEventListener('focusin', event => {
      runningAnimations.forEach(animation => {
        const element = animation.effect?.target;
        if (element?.contains(event.target)) animation.cancel();
      });
    });
  }

  const hero = document.querySelector('.hero');
  const heroPreview = document.querySelector('.hero-preview');
  let scrollFrame = 0;
  function updateScrollMotion() {
    scrollFrame = 0;
    const reduced = motionPreference.matches;
    const availableScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = availableScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / availableScroll)) : 0;
    const heroTop = hero.getBoundingClientRect().top;
    const limit = window.innerWidth > 820 ? 42 : 18;
    const offset = reduced ? 0 : -Math.min(limit, Math.max(0, -heroTop * .07));
    heroPreview.style.translate = offset ? `0 ${offset}px` : '';
    document.documentElement.style.setProperty('--page-progress', reduced ? '0' : String(progress));
  }
  function requestScrollUpdate() {
    if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollMotion);
  }
  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  motionPreference.addEventListener('change', requestScrollUpdate);
  requestScrollUpdate();
})();

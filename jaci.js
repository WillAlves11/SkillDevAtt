(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ===== Scroll progress bar ===== */
  function initScrollProgress() {
    const bar = document.querySelector('.scroll-progress');
    if (!bar) return;

    function update() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = `${progress}%`;
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ===== Reveal on scroll ===== */
  function initReveal() {
    if (prefersReduced) {
      document.querySelectorAll('.reveal, .section-line, .scroll-draw').forEach((el) => {
        el.classList.add('visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => {
      if (el.closest('.hero')) return;
      observer.observe(el);
    });

    document.querySelectorAll('.section-line, .scroll-draw').forEach((el) => {
      observer.observe(el);
    });

    const heroReveals = document.querySelectorAll('.hero .reveal');
    heroReveals.forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), 200 + i * 100);
    });
  }

  /* ===== Parallax & scroll-linked motion ===== */
  function initScrollMotion() {
    if (prefersReduced) return;

    const parallaxEls = document.querySelectorAll('.parallax');
    const sections = document.querySelectorAll('[data-scroll-section]');
    let ticking = false;

    function update() {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.speed) || 0.1;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const offset = (center - vh / 2) * speed;
        el.style.transform = `translateY(${offset}px)`;
      });

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight;
        const visible = rect.bottom > 0 && rect.top < vh;
        if (!visible) return;
        const progress = 1 - Math.max(0, Math.min(1, rect.top / (vh * 0.85)));
        section.style.setProperty('--scroll-progress', progress.toFixed(3));
      });

      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  /* ===== Cards tilt on scroll ===== */
  function initCardScrollEffect() {
    if (prefersReduced) return;

    const cards = document.querySelectorAll('.page-card');
    let ticking = false;

    function update() {
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const vh = window.innerHeight;

        if (rect.top > vh || rect.bottom < 0) return;

        const centerY = rect.top + rect.height / 2;
        const ratio = (centerY - vh / 2) / (vh / 2);
        const rotateX = ratio * -4;
        const translateY = Math.abs(ratio) * -6;

        if (card.classList.contains('visible')) {
          card.style.transform = `perspective(800px) rotateX(${rotateX}deg) translateY(${translateY}px)`;
        }
      });
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  /* ===== Active nav link on scroll ===== */
  function initNavActive() {
    const links = document.querySelectorAll('.nav-links a[href^="#"]');
    const sections = [];

    links.forEach((link) => {
      const id = link.getAttribute('href');
      const section = document.querySelector(id);
      if (section) sections.push({ link, section });
    });

    function update() {
      const scrollY = window.scrollY + 120;
      let current = sections[0];

      sections.forEach(({ link, section }) => {
        if (section.offsetTop <= scrollY) current = { link, section };
        link.classList.remove('active');
      });

      current?.link.classList.add('active');
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ===== Counter animation ===== */
  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          const duration = 1600;
          const start = performance.now();

          function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(eased * target);
            if (progress < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => observer.observe(c));
  }

  /* ===== Header scroll ===== */
  function initHeader() {
    const header = document.querySelector('.header');
    window.addEventListener(
      'scroll',
      () => header.classList.toggle('scrolled', window.scrollY > 40),
      { passive: true }
    );
  }

  /* ===== Mobile nav ===== */
  function initNav() {
    const toggle = document.querySelector('.nav-toggle');
    const overlay = document.querySelector('.nav-overlay');
    const links = document.querySelector('.nav-links');

    function setMenuOpen(open) {
      links?.classList.toggle('open', open);
      toggle?.classList.toggle('open', open);
      overlay?.classList.toggle('open', open);
      overlay?.setAttribute('aria-hidden', String(!open));
      toggle?.setAttribute('aria-expanded', String(open));
      toggle?.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      document.body.classList.toggle('nav-open', open);
    }

    toggle?.addEventListener('click', () => {
      setMenuOpen(!links?.classList.contains('open'));
    });

    overlay?.addEventListener('click', () => setMenuOpen(false));

    links?.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setMenuOpen(false));
    });
  }

  initScrollProgress();
  initReveal();
  initScrollMotion();
  initCardScrollEffect();
  initNavActive();
  initCounters();
  initHeader();
  initNav();
})();

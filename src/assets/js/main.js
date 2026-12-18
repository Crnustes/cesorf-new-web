// Interacciones mínimas. El sitio funciona completo sin JS (FAQ con <details> nativo,
// contenido visible: las animaciones solo se activan con la clase .js).
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- Menú móvil -------------------------------------------------------
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');

  if (toggle && nav) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    nav.addEventListener('click', (e) => e.target.closest('a') && setOpen(false));
  }

  // --- Barra de progreso de lectura ------------------------------------
  const progress = document.querySelector('[data-progress]');
  const main = document.querySelector('main');

  if (progress && main) {
    let ticking = false;
    const update = () => {
      const total = main.offsetHeight - window.innerHeight;
      const value = total > 0 ? Math.min(Math.max(window.scrollY / total, 0), 1) : 0;
      progress.style.setProperty('--progress', value.toFixed(4));
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  // --- Formularios sin destino definido: se valida, pero no se envía nada -
  document.querySelectorAll('form[data-prototype]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.querySelector('[role="status"]').hidden = false;
    });
  });

  // --- Aparición al hacer scroll ---------------------------------------
  const items = document.querySelectorAll('[data-reveal]');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  // Cascada: hermanos con data-reveal entran uno tras otro (--i → transition-delay)
  items.forEach((el) => {
    const siblings = [...el.parentElement.children].filter((s) => s.hasAttribute('data-reveal'));
    if (siblings.length > 1) el.style.setProperty('--i', siblings.indexOf(el));
  });

  // Cifras que cuentan hasta su valor. Al terminar, el texto queda idéntico al original.
  const countUp = (el) => {
    const original = el.textContent;
    const target = Number(original.replace(/\D/g, ''));
    if (!target) return;
    const format = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    const duration = 1400;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = p < 1 ? format(Math.round(target * eased)) : original;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          entry.target.querySelectorAll('[data-count]').forEach(countUp);
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  items.forEach((el) => io.observe(el));
})();

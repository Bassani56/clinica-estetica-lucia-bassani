/* ============================
      MENU TOGGLE
============================ */
document.querySelectorAll('.menu-central').forEach((menu, index) => {
    const toggle = menu.querySelector('.menu-toggle');
    const options = menu.querySelector('.opcoes');

    if (!toggle || !options) return;

    const menuId = `menu-opcoes-${index + 1}`;
    options.id = menuId;
    toggle.setAttribute('aria-controls', menuId);

    const closeMenu = () => {
        menu.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('menu-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
    });

    options.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            if (window.matchMedia('(max-width: 1024px)').matches) {
                closeMenu();
            }
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu();
        }
    });
});

/* ============================
      SCROLL-AWARE HEADER
============================ */
(function () {
    const header = document.querySelector('.menu_container');
    if (!header) return;

    const scrollThreshold = 80;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }, { passive: true });
})();

/* ============================
      ACTIVE NAV LINK
============================ */
(function () {
    const currentPath = window.location.pathname;
    const links = document.querySelectorAll('.opcoes a');

    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href && currentPath.includes(href.replace(/^\//, ''))) {
            link.classList.add('active');
        }
    });
})();

/* ============================
      FADE-IN ON SCROLL
============================ */
(function () {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const observerOptions = {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
})();


/* ============================
      CAROUSEL NAVIGATION
============================ */
(function () {
    const carousel = document.querySelector('.carousel');
    const btnLeft = document.querySelector('.carousel-btn-left');
    const btnRight = document.querySelector('.carousel-btn-right');

    if (!carousel || !btnLeft || !btnRight) return;

    function getScrollAmount() {
        const card = carousel.querySelector('.card');
        if (!card) return 300;
        return card.offsetWidth + 16; // card width + gap
    }

    function updateButtons() {
        const maxScroll = carousel.scrollWidth - carousel.clientWidth;
        btnLeft.disabled = carousel.scrollLeft <= 2;
        btnRight.disabled = carousel.scrollLeft >= maxScroll - 2;
    }

    btnLeft.addEventListener('click', () => {
        carousel.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
    });

    btnRight.addEventListener('click', () => {
        carousel.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
    });

    carousel.addEventListener('scroll', updateButtons, { passive: true });
    window.addEventListener('resize', updateButtons);

    // Initial state
    updateButtons();
})();

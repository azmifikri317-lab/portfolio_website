/* ==========================================================================
   EDITORIAL PORTFOLIO INTERACTIONS
   ========================================================================== */

(function () {
    'use strict';

    document.documentElement.classList.add('js-ready');

    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var header = document.querySelector('.site-header');
    var navToggle = document.querySelector('.nav-toggle');
    var navMenu = document.querySelector('.nav-menu');
    var navLinks = document.querySelectorAll('.nav-link');

    /* ----------------------------------------------------------------------
       Header scroll state & back-to-top
    ---------------------------------------------------------------------- */
    var backToTopLink = document.querySelector('.back-to-top');

    function updateHeaderState() {
        if (!header) return;
        header.classList.toggle('is-scrolled', window.scrollY > 24);
    }

    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });

    if (backToTopLink) {
        backToTopLink.addEventListener('click', function (event) {
            event.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
        });
    }

    /* ----------------------------------------------------------------------
       Mobile navigation drawer
    ---------------------------------------------------------------------- */
    function closeMobileMenu() {
        if (!navToggle || !navMenu) return;
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('is-open');
    }

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', String(!isOpen));
            navMenu.classList.toggle('is-open', !isOpen);
        });

        navLinks.forEach(function (link) {
            link.addEventListener('click', closeMobileMenu);
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') {
                closeMobileMenu();
            }
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth > 768) {
                closeMobileMenu();
            }
        });
    }

    /* ----------------------------------------------------------------------
       Image reveal
    ---------------------------------------------------------------------- */
    var revealImages = document.querySelectorAll('.reveal-image');
    revealImages.forEach(function (img) {
        function markLoaded() {
            img.classList.add('is-loaded');
        }

        if (img.complete) {
            markLoaded();
        } else {
            img.addEventListener('load', markLoaded, { once: true });
            img.addEventListener('error', markLoaded, { once: true });
        }
    });

    /* ----------------------------------------------------------------------
       Editorial scroll reveal
    ---------------------------------------------------------------------- */
    var revealElements = document.querySelectorAll('[data-reveal]');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealElements.forEach(function (el) {
            el.classList.add('is-visible');
        });
    } else {
        var revealObserver = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    var el = entry.target;
                    var delay = parseInt(el.getAttribute('data-reveal-delay') || '0', 10);
                    if (delay > 0) {
                        el.style.transitionDelay = delay + 'ms';
                    }
                    el.classList.add('is-visible');
                    observer.unobserve(el);
                });
            },
            {
                threshold: 0.12,
                rootMargin: '0px 0px -40px 0px'
            }
        );

        revealElements.forEach(function (el) {
            revealObserver.observe(el);
        });
    }

    /* ----------------------------------------------------------------------
       Active navigation link tracking
    ---------------------------------------------------------------------- */
    var sections = document.querySelectorAll('main section[id]');
    if ('IntersectionObserver' in window && sections.length > 0 && navLinks.length > 0) {
        var sectionObserver = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    var activeId = '#' + entry.target.id;
                    navLinks.forEach(function (link) {
                        link.classList.toggle('is-active', link.getAttribute('href') === activeId);
                    });
                });
            },
            {
                rootMargin: '-35% 0px -50% 0px',
                threshold: 0
            }
        );

        sections.forEach(function (section) {
            sectionObserver.observe(section);
        });
    }
})();


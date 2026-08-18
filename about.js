/* =========================================================
   IRONCORE — About page interactivity
   - Mobile navigation
   - Sticky header on scroll
   - Scroll-triggered fade animations
   - Counter animation for the "Why We Are Different" section
   - Back-to-top button
   ========================================================= */

(function () {
    'use strict';

    /* -------------------------------------------------
       1) Dynamic year in footer
       ------------------------------------------------- */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* -------------------------------------------------
       2) Mobile navigation toggle
       ------------------------------------------------- */
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav__link');

    function closeNav() {
        if (!nav || !hamburger) return;
        nav.classList.remove('is-open');
        hamburger.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    if (hamburger && nav) {
        hamburger.addEventListener('click', function () {
            const isOpen = nav.classList.toggle('is-open');
            hamburger.classList.toggle('is-open', isOpen);
            hamburger.setAttribute('aria-expanded', String(isOpen));
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });
        navLinks.forEach(function (link) { link.addEventListener('click', closeNav); });
        window.addEventListener('resize', function () {
            if (window.innerWidth > 768) closeNav();
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeNav();
        });
    }

    /* -------------------------------------------------
       3) Header scroll state
       ------------------------------------------------- */
    const header = document.getElementById('header');
    function onScroll() {
        if (!header) return;
        if (window.scrollY > 20) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* -------------------------------------------------
       4) Counter animation for "Why We Are Different"
       ------------------------------------------------- */
    const counters = document.querySelectorAll('.diff-stat__num');

    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-target'), 10);
        if (isNaN(target)) return;
        const duration = 1800;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target);
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target;
            }
        }
        requestAnimationFrame(update);
    }

    let countersStarted = false;
    function startCounters() {
        if (countersStarted) return;
        countersStarted = true;
        counters.forEach(animateCounter);
    }

    /* -------------------------------------------------
       5) Scroll-triggered fade animations + counter trigger
       ------------------------------------------------- */
    const animEls = document.querySelectorAll('[data-anim]');

    if ('IntersectionObserver' in window) {
        const animObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const delay = entry.target.getAttribute('data-anim-delay');
                    if (delay) {
                        entry.target.style.transitionDelay = delay + 'ms';
                    }
                    entry.target.classList.add('is-visible');
                    animObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

        animEls.forEach(function (el) { animObserver.observe(el); });

        // Trigger diff-stat counters when they enter viewport
        const firstDiffStat = document.querySelector('.diff-stat__num');
        if (firstDiffStat) {
            const statsObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        startCounters();
                        statsObserver.disconnect();
                    }
                });
            }, { threshold: 0.3 });
            statsObserver.observe(firstDiffStat);
        }
    } else {
        animEls.forEach(function (el) { el.classList.add('is-visible'); });
        startCounters();
    }

    /* -------------------------------------------------
       6) Back to top button
       ------------------------------------------------- */
    const backToTop = document.getElementById('backToTop');

    function toggleBackToTop() {
        if (!backToTop) return;
        if (window.scrollY > 600) {
            backToTop.classList.add('is-visible');
        } else {
            backToTop.classList.remove('is-visible');
        }
    }
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    if (backToTop) {
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

})();

/* =========================================================
   IRONCORE — Contact page interactivity
   - Mobile navigation
   - Sticky header on scroll
   - Scroll-triggered fade animations
   - Contact form validation + success state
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
       4) Scroll-triggered fade animations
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
    } else {
        animEls.forEach(function (el) { el.classList.add('is-visible'); });
    }

    /* -------------------------------------------------
       5) Back to top button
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

    /* -------------------------------------------------
       6) Contact form validation + simulated submit
       ------------------------------------------------- */
    const form = document.getElementById('contactForm');
    const successBox = document.getElementById('formSuccess');

    // Email regex — reasonably strict
    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    // Phone — optional but must contain at least 7 digits if provided
    const PHONE_RE = /^[\d\s+\-()]{7,}$/;

    function setError(field, message) {
        const group = field.closest('.form-group');
        if (!group) return;
        group.classList.add('has-error');
        const errorEl = group.querySelector('.form-error');
        if (errorEl) errorEl.textContent = message;
    }

    function clearError(field) {
        const group = field.closest('.form-group');
        if (!group) return;
        group.classList.remove('has-error');
        const errorEl = group.querySelector('.form-error');
        if (errorEl) errorEl.textContent = '';
    }

    function validateField(field) {
        const value = (field.value || '').trim();
        const name = field.getAttribute('name');

        if (field.hasAttribute('required') && value === '') {
            setError(field, 'This field is required.');
            return false;
        }

        if (name === 'email' && value !== '') {
            if (!EMAIL_RE.test(value)) {
                setError(field, 'Please enter a valid email address.');
                return false;
            }
        }

        if (name === 'phone' && value !== '') {
            if (!PHONE_RE.test(value)) {
                setError(field, 'Please enter a valid phone number.');
                return false;
            }
        }

        if (name === 'name' && value !== '' && value.length < 2) {
            setError(field, 'Please enter your full name.');
            return false;
        }

        if (name === 'subject' && value !== '' && value.length < 3) {
            setError(field, 'Subject is too short.');
            return false;
        }

        if (name === 'message' && value !== '' && value.length < 10) {
            setError(field, 'Message should be at least 10 characters.');
            return false;
        }

        clearError(field);
        return true;
    }

    if (form) {
        const fields = form.querySelectorAll('input, textarea');

        // Live validation — clear error as the user types
        fields.forEach(function (field) {
            field.addEventListener('input', function () {
                if (field.closest('.form-group').classList.contains('has-error')) {
                    validateField(field);
                }
            });
            field.addEventListener('blur', function () {
                validateField(field);
            });
        });

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            let valid = true;
            fields.forEach(function (field) {
                if (!validateField(field)) valid = false;
            });

            if (!valid) {
                // Focus the first invalid field
                const firstError = form.querySelector('.form-group.has-error input, .form-group.has-error textarea');
                if (firstError) firstError.focus();
                return;
            }

            // Simulate a successful submission
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
            }

            setTimeout(function () {
                if (successBox) successBox.classList.add('is-visible');
                form.reset();
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
                }
                // Smooth scroll to the success message
                if (successBox) {
                    successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 900);
        });
    }

})();

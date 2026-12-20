
(() => {
    'use strict';

    // ==========================================
    // 1. PRELOADER
    // ==========================================

    const preloader = document.getElementById('preloader');

    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader?.classList.add('is-hidden');
        }, 950);
    });

    // ==========================================
    // 2. MENU MOBILE
    // ==========================================

    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('mainNav');

    const closeMenu = () => {
        nav?.classList.remove('is-open');
        toggle?.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
    };

    toggle?.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';

        toggle.setAttribute('aria-expanded', String(!isOpen));
        nav?.classList.toggle('is-open', !isOpen);
        document.body.classList.toggle('menu-open', !isOpen);
    });

    nav?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeMenu();
    });

    // ==========================================
    // 3. COMPTE À REBOURS
    // Événement : 22 décembre 2026 à 08h30
    // Heure du Togo : UTC+0
    // ==========================================

    const countdown = document.getElementById('countdown');

    const target = new Date(
        '2026-12-22T08:30:00+00:00'
    ).getTime();

    const tick = () => {
        if (!countdown) return;

        const now = Date.now();
        let diff = Math.max(0, target - now);

        const days = Math.floor(diff / 86400000);
        diff %= 86400000;

        const hours = Math.floor(diff / 3600000);
        diff %= 3600000;

        const mins = Math.floor(diff / 60000);

        if (now >= target) {
            countdown.innerHTML = `
                <b>00</b><small>J</small>
                <b>00</b><small>H</small>
                <b>00</b><small>MIN</small>
            `;
            return;
        }

        countdown.innerHTML = `
            <b>${String(days).padStart(2, '0')}</b><small>J</small>
            <b>${String(hours).padStart(2, '0')}</b><small>H</small>
            <b>${String(mins).padStart(2, '0')}</b><small>MIN</small>
        `;
    };

    tick();
    setInterval(tick, 60000);

    // ==========================================
    // 4. CARROUSEL LAKE VIEW
    // ==========================================

    const slides = [...document.querySelectorAll('.slide')];
    const dots = [...document.querySelectorAll('#carouselDots button')];
    const counter = document.getElementById('slideCounter');
    const carousel = document.getElementById('lakeCarousel');

    let current = 0;
    let timer = null;

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    function show(index) {
        if (!slides.length) return;

        current = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === current);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === current);
            dot.setAttribute('aria-current', i === current ? 'true' : 'false');
        });

        if (counter) {
            counter.textContent =
                `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
        }
    }

    function stopCarousel() {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    }

    function restartCarousel() {
        stopCarousel();

        if (slides.length < 2 || reducedMotion.matches) return;

        timer = setInterval(() => {
            show(current + 1);
        }, 5500);
    }

    document.getElementById('prevSlide')?.addEventListener('click', () => {
        show(current - 1);
        restartCarousel();
    });

    document.getElementById('nextSlide')?.addEventListener('click', () => {
        show(current + 1);
        restartCarousel();
    });

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            show(i);
            restartCarousel();
        });
    });

    carousel?.addEventListener('mouseenter', stopCarousel);
    carousel?.addEventListener('mouseleave', restartCarousel);

    carousel?.addEventListener('focusin', stopCarousel);
    carousel?.addEventListener('focusout', restartCarousel);

    carousel?.addEventListener('touchstart', stopCarousel, {
        passive: true
    });

    carousel?.addEventListener('touchend', restartCarousel, {
        passive: true
    });

    reducedMotion.addEventListener?.('change', restartCarousel);

    if (slides.length) {
        show(0);
        restartCarousel();
    }

    // ==========================================
    // 5. ANIMATIONS AU DÉFILEMENT
    // ==========================================

    const animatedElements = document.querySelectorAll(
        '.section-pad, .visual-heading, .carousel, .mega-content'
    );

    if (
        'IntersectionObserver' in window &&
        !reducedMotion.matches
    ) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        animatedElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        animatedElements.forEach(element => {
            element.classList.add('in-view');
        });
    }

})();

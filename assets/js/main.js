(() => {
    'use strict';

    // PRELOADER
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        window.setTimeout(() => preloader?.classList.add('is-hidden'), 950);
    }, { once: true });

    // MENU MOBILE
    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('mainNav');
    const closeMenu = () => {
        nav?.classList.remove('is-open');
        toggle?.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
    };
    toggle?.addEventListener('click', () => {
        const open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!open));
        nav?.classList.toggle('is-open', !open);
        document.body.classList.toggle('menu-open', !open);
    });
    nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeMenu();
    });

    // COMPTE À REBOURS : 22/12/2026 à 08h30, heure du Togo (UTC+0)
    const countdown = document.getElementById('countdown');
    const target = new Date('2026-12-22T08:30:00+00:00').getTime();
    const tick = () => {
        if (!countdown) return;
        let diff = Math.max(0, target - Date.now());
        const days = Math.floor(diff / 86400000); diff %= 86400000;
        const hours = Math.floor(diff / 3600000); diff %= 3600000;
        const mins = Math.floor(diff / 60000);
        if (Date.now() >= target) {
            countdown.innerHTML = '<b>00</b><small>J</small><b>00</b><small>H</small><b>00</b><small>MIN</small>';
            return;
        }
        countdown.innerHTML = `<b>${String(days).padStart(2,'0')}</b><small>J</small><b>${String(hours).padStart(2,'0')}</b><small>H</small><b>${String(mins).padStart(2,'0')}</b><small>MIN</small>`;
    };
    tick();
    if (countdown) window.setInterval(tick, 60000);

    // CARROUSEL
    const slides = [...document.querySelectorAll('.slide')];
    const dots = [...document.querySelectorAll('#carouselDots button')];
    const counter = document.getElementById('slideCounter');
    const carousel = document.getElementById('lakeCarousel');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let current = 0;
    let timer = null;
    const show = index => {
        if (!slides.length) return;
        current = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === current);
            dot.setAttribute('aria-current', i === current ? 'true' : 'false');
        });
        if (counter) counter.textContent = `${String(current + 1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
    };
    const stop = () => { if (timer) window.clearInterval(timer); timer = null; };
    const restart = () => {
        stop();
        if (slides.length < 2 || reducedMotion.matches) return;
        timer = window.setInterval(() => show(current + 1), 5500);
    };
    document.getElementById('prevSlide')?.addEventListener('click', () => { show(current - 1); restart(); });
    document.getElementById('nextSlide')?.addEventListener('click', () => { show(current + 1); restart(); });
    dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); restart(); }));
    carousel?.addEventListener('mouseenter', stop);
    carousel?.addEventListener('mouseleave', restart);
    carousel?.addEventListener('focusin', stop);
    carousel?.addEventListener('focusout', restart);
    carousel?.addEventListener('touchstart', stop, { passive: true });
    carousel?.addEventListener('touchend', restart, { passive: true });
    if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', restart);
    else reducedMotion.addListener?.(restart);
    if (slides.length) { show(0); restart(); }

    // ANIMATIONS AU DÉFILEMENT
    const animated = document.querySelectorAll('.section-pad, .visual-heading, .carousel, .mega-content');
    if ('IntersectionObserver' in window && !reducedMotion.matches) {
        const observer = new IntersectionObserver(entries => entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        }), { threshold: .12 });
        animated.forEach(element => observer.observe(element));
    } else {
        animated.forEach(element => element.classList.add('in-view'));
    }
})();


(() => {
    'use strict';

    // ==========================================
    // 1. CONFIGURATION DE LA GALERIE
    // ==========================================

    // Ouverture : 23 décembre 2026 à 00h00 (Togo UTC+0).
    const release = new Date(
        '2026-12-23T00:00:00+00:00'
    );

    const locked = document.getElementById('galleryLocked');
    const grid = document.getElementById('galleryGrid');
    const lightbox = document.getElementById('lightbox');
    const image = document.getElementById('lightboxImage');
    const closeButton = document.getElementById('closeLightbox');

    // Ajouter ici les photos dans assets/images/gallery/.
    const photos = [
        // {
        //     src: 'assets/images/gallery/photo-01.jpg',
        //     alt: 'Un moment de la sortie à Lake View'
        // },
    ];

    let releaseTimer = null;
    let lastFocusedElement = null;

    // ==========================================
    // 2. AFFICHAGE DES PHOTOS
    // ==========================================

    function render() {
        if (!locked || !grid) return;

        if (Date.now() < release.getTime()) {
            locked.hidden = false;
            grid.hidden = true;
            return;
        }

        locked.hidden = true;
        grid.hidden = false;

        if (!photos.length) {
            grid.innerHTML = `
                <p class="gallery-empty">
                    Les photos arrivent bientôt.
                    L’équipe prépare la sélection des meilleurs souvenirs !
                </p>
            `;
            return;
        }

        grid.innerHTML = photos.map((photo, index) => `
            <button
                class="gallery-item"
                type="button"
                data-index="${index}"
                aria-label="Afficher la photo ${index + 1}"
            >
                <img
                    src="${photo.src}"
                    alt="${photo.alt}"
                    loading="lazy"
                >
            </button>
        `).join('');

        grid.querySelectorAll('.gallery-item').forEach(button => {
            button.addEventListener('click', () => {
                openLightbox(Number(button.dataset.index), button);
            });
        });
    }

    // ==========================================
    // 3. OUVERTURE DU LIGHTBOX
    // ==========================================

    function openLightbox(index, trigger) {
        if (!lightbox || !image || !photos[index]) return;

        const photo = photos[index];

        lastFocusedElement = trigger;

        image.src = photo.src;
        image.alt = photo.alt;

        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');

        document.body.classList.add('lightbox-open');

        closeButton?.focus();
    }

    // ==========================================
    // 4. FERMETURE DU LIGHTBOX
    // ==========================================

    function closeLightbox() {
        if (!lightbox) return;

        lightbox.classList.remove('is-open');
        lightbox.setAttribute('aria-hidden', 'true');

        document.body.classList.remove('lightbox-open');

        if (image) {
            image.removeAttribute('src');
            image.alt = '';
        }

        lastFocusedElement?.focus();
        lastFocusedElement = null;
    }

    closeButton?.addEventListener('click', closeLightbox);

    lightbox?.addEventListener('click', event => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && lightbox?.classList.contains('is-open')) {
            closeLightbox();
        }
    });

    // ==========================================
    // 5. OUVERTURE AUTOMATIQUE À LA DATE PRÉVUE
    // ==========================================

    function scheduleRelease() {
        const remaining = release.getTime() - Date.now();

        if (remaining <= 0) {
            render();
            return;
        }

        releaseTimer = setTimeout(() => {
            render();
            scheduleRelease();
        }, Math.min(remaining, 2147483647));
    }

    // ==========================================
    // 6. INITIALISATION
    // ==========================================

    render();
    scheduleRelease();

})();

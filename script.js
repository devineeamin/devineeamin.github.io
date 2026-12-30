document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function () {
            const isOpen = navMenu.classList.toggle('is-open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });
    }

    // Only the Event gallery needs masonry row sizing.
    const eventGrid = document.querySelector('.gallery-grid--event');
    if (eventGrid) {
        const resizeGridItems = function () {
            const style = window.getComputedStyle(eventGrid);
            const rowHeight = parseFloat(style.gridAutoRows);
            const rowGap = parseFloat(style.rowGap);
            eventGrid.querySelectorAll('.gallery-item').forEach(function (item) {
                const img = item.querySelector('img');
                const height = img.getBoundingClientRect().height;
                if (height > 0) {
                    item.style.gridRowEnd = `span ${Math.ceil((height + rowGap) / (rowHeight + rowGap))}`;
                }
            });
        };
        eventGrid.querySelectorAll('img').forEach(function (img) {
            img.addEventListener('load', resizeGridItems);
        });
        window.addEventListener('resize', resizeGridItems);
        resizeGridItems();
    }

    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    const lightboxImage = document.getElementById('lightbox-image');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    const currentImageSpan = document.getElementById('current-image');
    const images = Array.from(document.querySelectorAll('.gallery-item img'));
    let currentImageIndex = 0;
    let opener = null;
    document.getElementById('total-images').textContent = images.length;

    function showImage(index) {
        currentImageIndex = (index + images.length) % images.length;
        lightboxImage.src = images[currentImageIndex].src;
        lightboxImage.alt = images[currentImageIndex].alt;
        currentImageSpan.textContent = currentImageIndex + 1;
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        if (opener) opener.focus();
    }

    images.forEach(function (img, index) {
        img.closest('.gallery-item').addEventListener('click', function () {
            opener = this;
            showImage(index);
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
            closeBtn.focus();
        });
    });
    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', function () { showImage(currentImageIndex - 1); });
    nextBtn.addEventListener('click', function () { showImage(currentImageIndex + 1); });
    lightbox.addEventListener('click', function (event) {
        if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (event) {
        if (!lightbox.classList.contains('active')) return;
        if (event.key === 'Escape') closeLightbox();
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            showImage(currentImageIndex - 1);
        }
        if (event.key === 'ArrowRight') {
            event.preventDefault();
            showImage(currentImageIndex + 1);
        }
        if (event.key === 'Tab') {
            const controls = [closeBtn, prevBtn, nextBtn];
            const index = controls.indexOf(document.activeElement);
            event.preventDefault();
            controls[(index + (event.shiftKey ? controls.length - 1 : 1)) % controls.length].focus();
        }
    });
});

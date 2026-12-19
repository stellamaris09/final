/* Assignment 6: original Cycle2 slideshow controls, with a local fallback. */
(function () {
    var gallery = document.querySelector('.cycle-slideshow');
    var controls = document.querySelector('.slide-controls');
    var previous = document.getElementById('slide-prev');
    var next = document.getElementById('slide-next');
    var pause = document.getElementById('slide-pause');
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var paused = reduceMotion;

    function updatePauseButton() {
        pause.textContent = paused ? 'Play' : 'Pause';
    }

    /* Use the original jQuery Cycle2 plugin when the CDN loads. */
    if (window.jQuery && typeof window.jQuery.fn.cycle === 'function') {
        window.jQuery(function ($) {
            var slideshow = $('.cycle-slideshow');
            if (reduceMotion) {
                slideshow.cycle('pause');
            }
            updatePauseButton();
            controls.hidden = false;
            $('#slide-pause').on('click', function () {
                paused = !paused;
                slideshow.cycle(paused ? 'pause' : 'resume');
                updatePauseButton();
            });
        });
        return;
    }

    /* If the CDN is blocked, the same three slides and controls work locally. */
    var slides = Array.from(gallery.querySelectorAll('img'));
    var current = 0;
    var timer;
    var hovered = false;
    gallery.classList.add('fallback-slideshow');
    if (reduceMotion) {
        gallery.classList.add('reduced-motion');
    }

    function showSlide(index) {
        current = (index + slides.length) % slides.length;
        slides.forEach(function (slide, i) {
            slide.classList.toggle('is-active', i === current);
            slide.setAttribute('aria-hidden', i === current ? 'false' : 'true');
        });
    }

    function restartTimer() {
        window.clearInterval(timer);
        if (!paused && !hovered) {
            timer = window.setInterval(function () {
                showSlide(current + 1);
            }, 4500);
        }
    }

    previous.addEventListener('click', function () {
        showSlide(current - 1);
        restartTimer();
    });
    next.addEventListener('click', function () {
        showSlide(current + 1);
        restartTimer();
    });
    pause.addEventListener('click', function () {
        paused = !paused;
        updatePauseButton();
        restartTimer();
    });
    gallery.addEventListener('mouseenter', function () {
        hovered = true;
        restartTimer();
    });
    gallery.addEventListener('mouseleave', function () {
        hovered = false;
        restartTimer();
    });

    showSlide(0);
    updatePauseButton();
    controls.hidden = false;
    restartTimer();
}());

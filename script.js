document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const progressBar = document.getElementById('progress-bar');
    const slideCounter = document.getElementById('current-slide-num');
    const startScreen = document.getElementById('start-screen');
    const btnStart = document.getElementById('btn-start');
    const topNav = document.getElementById('top-nav');
    const controls = document.getElementById('controls');
    const btnNext = document.getElementById('btn-next');
    const btnPrev = document.getElementById('btn-prev');

    let currentSlideIndex = 0;
    let isAnimating = false;
    let hasStarted = false;

    btnStart.addEventListener('click', () => {
        startScreen.style.opacity = '0';
        setTimeout(() => {
            startScreen.style.display = 'none';
            topNav.style.display = 'flex';
            controls.style.display = 'flex';
            hasStarted = true;
            updateSlides();
        }, 600);
    });

    function updateSlides() {
        slides.forEach((slide, index) => {
            if (index === currentSlideIndex) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });

        const progress = (currentSlideIndex / (slides.length - 1)) * 100;
        progressBar.style.width = `${progress}%`;
        slideCounter.textContent = currentSlideIndex + 1;

        setTimeout(() => { isAnimating = false; }, 700);
    }

    function goToNextSlide() {
        if (!hasStarted || isAnimating) return;
        if (currentSlideIndex < slides.length - 1) {
            isAnimating = true;
            currentSlideIndex++;
            updateSlides();
        }
    }

    function goToPrevSlide() {
        if (!hasStarted || isAnimating) return;
        if (currentSlideIndex > 0) {
            isAnimating = true;
            currentSlideIndex--;
            updateSlides();
        }
    }
    
    btnNext.addEventListener('click', goToNextSlide);
    btnPrev.addEventListener('click', goToPrevSlide);

    document.addEventListener('keydown', (e) => {
        if (!hasStarted) {
            if (e.key === 'Enter' || e.key === ' ') btnStart.click();
            return;
        }
        if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) {
            e.preventDefault(); goToNextSlide();
        } else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) {
            e.preventDefault(); goToPrevSlide();
        }
    });

    let wheelTimer;
    document.addEventListener('wheel', (e) => {
        if (!hasStarted || isAnimating) return;
        if (window.innerWidth > 768) e.preventDefault();

        clearTimeout(wheelTimer);
        wheelTimer = setTimeout(() => {
            if (e.deltaY > 40) goToNextSlide();
            else if (e.deltaY < -40) goToPrevSlide();
        }, 50);
    }, { passive: false });

    let touchStartY = 0, touchStartX = 0;
    document.addEventListener('touchstart', (e) => {
        touchStartY = e.changedTouches[0].screenY;
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
        if (!hasStarted || isAnimating) return;
        
        const deltaY = e.changedTouches[0].screenY - touchStartY;
        const deltaX = e.changedTouches[0].screenX - touchStartX;

        if (Math.abs(deltaX) > Math.abs(deltaY)) {
            if (deltaX < -50) goToNextSlide();
            if (deltaX > 50) goToPrevSlide();
        } else {
            const slide = slides[currentSlideIndex];
            if (!(slide.scrollHeight > slide.clientHeight)) {
                if (deltaY < -50) goToNextSlide();
                if (deltaY > 50) goToPrevSlide();
            }
        }
    }, { passive: true });
});
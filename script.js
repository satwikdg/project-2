document.addEventListener('DOMContentLoaded', () => {
    
    // --- Sticky Header Logic ---
    const stickyHeader = document.getElementById('sticky-header');
    const hero = document.querySelector('.hero');

    window.addEventListener('scroll', () => {
        // Show header only after scrolling past the first fold (hero section)
        if (window.scrollY > hero.offsetHeight) {
            stickyHeader.classList.add('header-visible');
        } else {
            stickyHeader.classList.remove('header-visible');
        }
    });

    // --- Carousel Navigation ---
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextBtn = document.querySelector('.next');
    const prevBtn = document.querySelector('.prev');
    let currentIndex = 0;

    const updateSlide = () => {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
    };

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlide();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlide();
    });

    // --- Interactive Mouse-Follow Zoom ---
    slides.forEach(slide => {
        const img = slide.querySelector('.zoom-img');

        slide.addEventListener('mousemove', (e) => {
            const rect = slide.getBoundingClientRect();
            
            // Calculate mouse position as a percentage of the container
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;

            // Update transform origin to follow cursor
            img.style.transformOrigin = `${x}% ${y}%`;
        });

        slide.addEventListener('mouseleave', () => {
            img.style.transformOrigin = 'center center';
        });
    });
});
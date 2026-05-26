document.addEventListener('DOMContentLoaded', function() {
    // Анимация появления секций при прокрутке
    const observerOptions = {
        threshold: 0.1
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                sectionObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('section').forEach(section => {
        sectionObserver.observe(section);
    });
    
    // Плавная прокрутка для якорных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Добавление задержки для анимации карточек при загрузке
    const bookCards = document.querySelectorAll('.bookCard');
    bookCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.opacity = 1;
        card.style.transform = 'translateY(0)';
    });
    
    // Улучшение доступности: добавление атрибутов aria
    document.querySelectorAll('.bookCard').forEach(card => {
        const title = card.querySelector('.book-title').textContent;
        const author = card.querySelector('.book-author').textContent;
        card.setAttribute('role', 'article');
        card.setAttribute('aria-labelledby', `book-title-${title.replace(/\s+/g, '-')}`);
    });
    
    // Добавление года в копирайт автоматически
    const currentYear = new Date().getFullYear();
    const copyrightElement = document.querySelector('.copyright');
    if (copyrightElement) {
        copyrightElement.innerHTML = `&copy; ${currentYear} Voice a Generation. Все права защищены.`;
    }
});

// Карусель каталога
document.addEventListener('DOMContentLoaded', function() {
    const carouselTrack = document.querySelector('.carousel-track');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    const dots = document.querySelectorAll('.dot');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    
    // Функция перехода к слайду
    function goToSlide(slideIndex) {
        if (slideIndex < 0) slideIndex = slideCount - 1;
        if (slideIndex >= slideCount) slideIndex = 0;
        
        currentSlide = slideIndex;
        const slideWidth = slides[0].offsetWidth;
        carouselTrack.style.transform = `translateX(-${slideIndex * slideWidth}px)`;
        
        // Обновляем активные точки
        dots.forEach(dot => dot.classList.remove('active'));
        dots[slideIndex].classList.add('active');
    }
    
    // Кнопка "Назад"
    prevBtn.addEventListener('click', () => {
        goToSlide(currentSlide - 1);
    });
    
    // Кнопка "Вперед"
    nextBtn.addEventListener('click', () => {
        goToSlide(currentSlide + 1);
    });
    
    // Клик по точкам
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const slideIndex = parseInt(dot.getAttribute('data-slide'));
            goToSlide(slideIndex);
        });
    });
    
    // Автопрокрутка (опционально)
    let autoSlideInterval = setInterval(() => {
        goToSlide(currentSlide + 1);
    }, 5000);
    
    // Остановка автопрокрутки при наведении
    carouselTrack.addEventListener('mouseenter', () => {
        clearInterval(autoSlideInterval);
    });
    
    carouselTrack.addEventListener('mouseleave', () => {
        autoSlideInterval = setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 5000);
    });
    
    // Touch swipe для мобильных
    let touchStartX = 0;
    let touchEndX = 0;
    
    carouselTrack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    carouselTrack.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        if (touchStartX - touchEndX > swipeThreshold) {
            // Свайп влево - следующий слайд
            goToSlide(currentSlide + 1);
        }
        if (touchEndX - touchStartX > swipeThreshold) {
            // Свайп вправо - предыдущий слайд
            goToSlide(currentSlide - 1);
        }
    }
});
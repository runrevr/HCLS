/* ==========================================================================
   Hero Image Slider - Hayden Creek Luxe Salon
   ========================================================================== */

class HeroSlider {
  constructor(container) {
    this.container = container;
    this.slides = container.querySelectorAll('.hero-slider__slide');
    this.indicators = container.querySelectorAll('.hero-slider__indicator');
    this.currentIndex = 0;
    this.isAnimating = false;
    this.autoplayInterval = null;
    this.autoplayDelay = 5000; // 5 seconds
    this.direction = 'up';

    this.init();
  }

  init() {
    // Preload images
    this.preloadImages().then(() => {
      // Show first slide
      this.showSlide(0);

      // Start autoplay
      this.startAutoplay();

      // Bind events
      this.bindEvents();
    });
  }

  preloadImages() {
    const imagePromises = Array.from(this.slides).map((slide) => {
      const img = slide.querySelector('.hero-slider__image');
      if (img && img.src) {
        return new Promise((resolve, reject) => {
          if (img.complete) {
            resolve();
          } else {
            img.onload = resolve;
            img.onerror = reject;
          }
        });
      }
      return Promise.resolve();
    });

    return Promise.all(imagePromises);
  }

  bindEvents() {
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        this.next();
      } else if (e.key === 'ArrowLeft') {
        this.previous();
      }
    });

    // Indicator clicks
    this.indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => {
        if (index !== this.currentIndex) {
          this.direction = index > this.currentIndex ? 'up' : 'down';
          this.goToSlide(index);
        }
      });
    });

    // Pause on hover (optional)
    this.container.addEventListener('mouseenter', () => {
      this.stopAutoplay();
    });

    this.container.addEventListener('mouseleave', () => {
      this.startAutoplay();
    });
  }

  showSlide(index) {
    // Remove active class from all slides
    this.slides.forEach((slide) => {
      slide.classList.remove('active', 'exit-up', 'exit-down');
    });

    // Add active class to current slide
    this.slides[index].classList.add('active');

    // Update indicators
    this.updateIndicators(index);
  }

  goToSlide(index) {
    if (this.isAnimating || index === this.currentIndex) return;

    this.isAnimating = true;

    // Exit current slide
    const currentSlide = this.slides[this.currentIndex];
    const exitClass = this.direction === 'up' ? 'exit-up' : 'exit-down';
    currentSlide.classList.remove('active');
    currentSlide.classList.add(exitClass);

    // Show new slide
    this.currentIndex = index;
    this.slides[this.currentIndex].classList.add('active');

    // Update indicators
    this.updateIndicators(this.currentIndex);

    // Reset animation lock after transition
    setTimeout(() => {
      currentSlide.classList.remove(exitClass);
      this.isAnimating = false;
    }, 1000);
  }

  next() {
    this.direction = 'up';
    const nextIndex = (this.currentIndex + 1) % this.slides.length;
    this.goToSlide(nextIndex);
  }

  previous() {
    this.direction = 'down';
    const prevIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
    this.goToSlide(prevIndex);
  }

  updateIndicators(index) {
    this.indicators.forEach((indicator, i) => {
      indicator.classList.toggle('active', i === index);
    });
  }

  startAutoplay() {
    this.stopAutoplay();
    this.autoplayInterval = setInterval(() => {
      this.next();
    }, this.autoplayDelay);
  }

  stopAutoplay() {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
      this.autoplayInterval = null;
    }
  }
}

// Initialize slider when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const sliderContainer = document.querySelector('.hero-slider');
  if (sliderContainer) {
    new HeroSlider(sliderContainer);
  }
});

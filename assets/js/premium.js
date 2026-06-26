document.addEventListener('DOMContentLoaded', () => {
  // 1. Page Loader
  const loader = document.querySelector('.page-loader');
  if (loader) {
    window.addEventListener('load', () => {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.visibility = 'hidden';
      }, 500);
    });
    // Fallback if window load doesn't fire fast enough
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.visibility = 'hidden';
      }, 500);
    }, 2000);
  }

  // 2. Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach((element) => {
      revealObserver.observe(element);
    });
  }

  // 3. Stats Counter Animation
  const counters = document.querySelectorAll('.counter-number');
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const targetNum = parseInt(target.getAttribute('data-target'), 10) || 0;
          const suffix = target.getAttribute('data-suffix') || '';
          let count = 0;
          const speed = 1000 / targetNum; // total duration 1s
          
          const updateCount = () => {
            const increment = Math.ceil(targetNum / 30);
            if (count < targetNum) {
              count += increment;
              if (count > targetNum) count = targetNum;
              target.innerText = count + suffix;
              setTimeout(updateCount, 30);
            } else {
              target.innerText = targetNum + suffix;
            }
          };
          updateCount();
          counterObserver.unobserve(target);
        }
      });
    }, {
      threshold: 0.5
    });

    counters.forEach(counter => counterObserver.observe(counter));
  }

  // 4. Testimonials Slider
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.carousel-dot');
  if (slides.length > 0 && dots.length > 0) {
    let currentSlide = 0;
    const totalSlides = slides.length;
    let slideInterval;

    const showSlide = (index) => {
      slides.forEach(s => {
        s.style.display = 'none';
        s.style.opacity = '0';
      });
      dots.forEach(d => d.classList.remove('active'));

      slides[index].style.display = 'block';
      setTimeout(() => {
        slides[index].style.opacity = '1';
      }, 50);
      dots[index].classList.add('active');
      currentSlide = index;
    };

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        showSlide(idx);
        resetTimer();
      });
    });

    const nextSlide = () => {
      const nextIdx = (currentSlide + 1) % totalSlides;
      showSlide(nextIdx);
    };

    const startTimer = () => {
      slideInterval = setInterval(nextSlide, 5000);
    };

    const resetTimer = () => {
      clearInterval(slideInterval);
      startTimer();
    };

    // Init first slide
    showSlide(0);
    startTimer();
  }

  // 5. Gallery Filters (Dynamic CSS transition and toggle)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');
  if (filterBtns.length > 0 && galleryCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        galleryCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filterValue === 'all' || category === filterValue) {
            card.style.display = 'block';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.8)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  // 6. Featured Moments Image Slider (Gallery page)
  const gallerySlides = document.querySelectorAll('.slide-item');
  const nextBtn = document.querySelector('.slider-btn.next');
  const prevBtn = document.querySelector('.slider-btn.prev');
  if (gallerySlides.length > 0) {
    let slideIndex = 0;
    
    const showGallerySlide = (n) => {
      gallerySlides.forEach(slide => slide.classList.remove('active'));
      slideIndex = (n + gallerySlides.length) % gallerySlides.length;
      gallerySlides[slideIndex].classList.add('active');
    };

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        showGallerySlide(slideIndex + 1);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        showGallerySlide(slideIndex - 1);
      });
    }

    // Auto slide every 6 seconds
    setInterval(() => {
      showGallerySlide(slideIndex + 1);
    }, 6000);
  }

  // 7. Sticky Header and Back-to-Top Button
  const header = document.querySelector('.main-header');
  const backToTop = document.querySelector('.back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    if (window.scrollY > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 8. Mobile Menu Toggle
  const toggleBtn = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('open');
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && e.target !== toggleBtn) {
        navMenu.classList.remove('open');
        const icon = toggleBtn.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-times');
        }
      }
    });

    // Close menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        const icon = toggleBtn.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-times');
        }
      });
    });
  }
});

// ===== Scroll-reveal animation =====
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach((el) => revealObserver.observe(el));

// Stagger process steps and industry cards individually
document.querySelectorAll('.process-grid').forEach((grid) => {
  grid.querySelectorAll('.step').forEach((step, i) => {
    step.style.transitionDelay = `${i * 80}ms`;
  });
});

// ===== Header shadow on scroll =====
const header = document.getElementById('header');
let lastY = window.scrollY;

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > 12) {
    header.style.boxShadow = '0 8px 24px -18px rgba(27,35,64,.35)';
  } else {
    header.style.boxShadow = 'none';
  }
  lastY = y;
});

// ===== Insights carousel arrows (simple scroll-into-view demo) =====
const insightCards = document.querySelectorAll('.insight-card');
const prevBtn = document.querySelector('.nav-circle[aria-label="Previous"]');
const nextBtn = document.querySelector('.nav-circle[aria-label="Next"]');
let activeInsight = 0;

function pulseCard(index) {
  insightCards.forEach((c, i) => {
    c.style.transform = i === index ? 'translateY(-4px)' : 'translateY(0)';
  });
}

if (prevBtn && nextBtn && insightCards.length) {
  nextBtn.addEventListener('click', () => {
    activeInsight = (activeInsight + 1) % insightCards.length;
    pulseCard(activeInsight);
  });
  prevBtn.addEventListener('click', () => {
    activeInsight = (activeInsight - 1 + insightCards.length) % insightCards.length;
    pulseCard(activeInsight);
  });
}

// ===== Hero Carousel Logic =====
const carouselNavs = document.querySelectorAll('.carousel-nav');
const carouselImgs = document.querySelectorAll('.carousel-img');
let currentHeroSlide = 0;
let heroSlideInterval;

function updateHeroCarousel(index) {
  // Update navs
  carouselNavs.forEach((nav, i) => {
    if (i === index) nav.classList.add('active');
    else nav.classList.remove('active');
  });

  // Update images
  carouselImgs.forEach((img, i) => {
    if (i === index) img.classList.add('active');
    else img.classList.remove('active');
  });

  currentHeroSlide = index;
}

function startHeroCarousel() {
  heroSlideInterval = setInterval(() => {
    const nextSlide = (currentHeroSlide + 1) % carouselImgs.length;
    updateHeroCarousel(nextSlide);
  }, 5000); // 10s
}

function resetHeroCarousel() {
  clearInterval(heroSlideInterval);
  startHeroCarousel();
}

if (carouselNavs.length && carouselImgs.length) {
  carouselNavs.forEach((nav, index) => {
    nav.addEventListener('click', () => {
      updateHeroCarousel(index);
      resetHeroCarousel(); // Restart the timer when manually clicked
    });
  });

  startHeroCarousel();
}

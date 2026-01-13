// ================================================
// EXPERIENCE SRI LANKA - JAVASCRIPT
// Interactive Features & Functionality
// ================================================

// ================================================
// DESTINATION DATA
// ================================================
const destinationsData = {
  sigiriya: {
    title: 'SIGIRIYA',
    image: 'assets/sigiriya.jpg?auto=compress&cs=tinysrgb&w=1600',
    description: 'Rising 200 meters above the surrounding plains, Sigiriya is an ancient rock fortress and palace ruins surrounded by the remains of an extensive network of gardens, reservoirs, and other structures. Built in the 5th century AD by King Kashyapa, this UNESCO World Heritage site showcases remarkable urban planning and hydraulic technology.',
    experiences: [
      'Climb the ancient rock fortress',
      'Marvel at the famous frescoes',
      'Explore the Mirror Wall inscriptions',
      'Walk through the royal gardens',
      'Witness breathtaking sunrise views'
    ]
  },
  ella: {
    title: 'ELLA',
    image: 'assets/ella.webp?auto=compress&cs=tinysrgb&w=1600',
    description: 'Nestled in the heart of Sri Lanka\'s hill country, Ella is a small mountain village surrounded by verdant tea plantations, misty valleys, and dramatic rock formations. This backpacker paradise offers cool climate, stunning hiking trails, and the iconic Nine Arch Bridge.',
    experiences: [
      'Hike to Little Adam\'s Peak',
      'Photograph Nine Arch Bridge',
      'Climb Ella Rock for panoramic views',
      'Zip-line through the hills',
      'Visit tea plantations and factories'
    ]
  },
  galle: {
    title: 'GALLE FORT',
    image: 'assets/galle.webp?auto=compress&cs=tinysrgb&w=1600',
    description: 'Galle Fort is a UNESCO World Heritage site showcasing a unique blend of European architectural styles and South Asian traditions. Built by the Portuguese in 1588 and extensively fortified by the Dutch in the 17th century, the fort remains a living city with residents, boutique hotels, museums, and cafes.',
    experiences: [
      'Walk along the historic ramparts',
      'Explore colonial-era buildings',
      'Visit the Maritime Museum',
      'Watch sunset from the lighthouse',
      'Shop for local crafts and art'
    ]
  },
  kandy: {
    title: 'KANDY',
    image: 'assets/kandy.jpg?auto=compress&cs=tinysrgb&w=1600',
    description: 'The last capital of the ancient kings of Sri Lanka, Kandy is a UNESCO World Heritage site that maintains its spiritual and cultural heritage. Home to the sacred Temple of the Tooth Relic, this city is surrounded by mountains and tea plantations, offering a perfect blend of history, culture, and natural beauty.',
    experiences: [
      'Visit the Temple of the Tooth',
      'Watch traditional Kandyan dance',
      'Stroll around Kandy Lake',
      'Explore the Royal Botanical Gardens',
      'Experience the Esala Perahera festival'
    ]
  },
  nuwara: {
    title: 'NUWARA ELIYA',
    image: 'assets/nuwara-eliya.webp?auto=compress&cs=tinysrgb&w=1600',
    description: 'Known as "Little England," Nuwara Eliya is a picturesque hill station located at 1,868 meters above sea level. This colonial-era town is the heart of Sri Lanka\'s tea country, surrounded by rolling hills covered in emerald tea plantations. The cool climate and British colonial architecture create a unique atmosphere.',
    experiences: [
      'Tour Ceylon tea estates',
      'Visit Pedro Tea Estate',
      'Explore Victoria Park',
      'Hike to Horton Plains and World\'s End',
      'Experience cool mountain weather'
    ]
  },
  yala: {
    title: 'YALA NATIONAL PARK',
    image: 'assets/yala.webp?auto=compress&cs=tinysrgb&w=1600',
    description: 'Yala National Park is Sri Lanka\'s most visited and second-largest national park, famous for having one of the highest leopard densities in the world. This wildlife haven spans diverse ecosystems including scrub jungle, grasslands, lagoons, and sandy beaches along the Indian Ocean.',
    experiences: [
      'Safari to spot leopards',
      'Observe elephants in the wild',
      'Bird watching (over 200 species)',
      'Visit ancient Buddhist sites',
      'Beach exploration along the coast'
    ]
  }
};

// ================================================
// PAGE LOADER
// ================================================
window.addEventListener('load', () => {
  const loader = document.getElementById('page-loader');
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 2500);
});

// ================================================
// CUSTOM CURSOR
// ================================================
const cursor = document.getElementById('custom-cursor');
const cursorFollower = document.getElementById('cursor-follower');

if (window.innerWidth > 768) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

    setTimeout(() => {
      cursorFollower.style.left = e.clientX + 'px';
      cursorFollower.style.top = e.clientY + 'px';
    }, 100);
  });

  const hoverElements = document.querySelectorAll('a, button, .destination-card');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-hover');
    });
  });
}

// ================================================
// SCROLL PROGRESS INDICATOR
// ================================================
window.addEventListener('scroll', () => {
  const scrollProgress = document.getElementById('scroll-progress');
  const windowHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight - windowHeight;
  const scrolled = (window.scrollY / documentHeight) * 100;
  scrollProgress.style.width = scrolled + '%';
});

// ================================================
// HEADER SCROLL EFFECT
// ================================================
const header = document.querySelector('.main-header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// ================================================
// SMOOTH SCROLLING FOR NAVIGATION
// ================================================
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      const offsetTop = targetSection.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }

    if (window.innerWidth <= 768) {
      document.querySelector('.nav-menu').classList.remove('active');
    }
  });
});

document.querySelector('.hero-cta').addEventListener('click', () => {
  const storySection = document.getElementById('story');
  const offsetTop = storySection.offsetTop - 80;
  window.scrollTo({
    top: offsetTop,
    behavior: 'smooth'
  });
});

// ================================================
// MOBILE MENU TOGGLE
// ================================================
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');

mobileMenuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// ================================================
// DARK MODE TOGGLE
// ================================================
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.querySelector('.theme-icon');

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark-mode');
  themeIcon.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    themeIcon.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  } else {
    themeIcon.textContent = '🌙';
    localStorage.setItem('theme', 'light');
  }
});

// ================================================
// SCROLL REVEAL ANIMATIONS
// ================================================
const revealElements = document.querySelectorAll('.reveal-text');

const revealOnScroll = () => {
  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 100) {
      el.classList.add('revealed');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// ================================================
// ANIMATED COUNTERS
// ================================================
const counters = document.querySelectorAll('.highlight-number');
let countersAnimated = false;

const animateCounters = () => {
  const highlightsSection = document.getElementById('highlights');
  const sectionTop = highlightsSection.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (sectionTop < windowHeight - 200 && !countersAnimated) {
    countersAnimated = true;

    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;

      const updateCounter = () => {
        current += increment;
        if (current < target) {
          counter.textContent = Math.floor(current);
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target;
        }
      };

      updateCounter();
    });
  }
};

window.addEventListener('scroll', animateCounters);

// ================================================
// DESTINATION CARDS - MODAL INTERACTION
// ================================================
const destinationCards = document.querySelectorAll('.destination-card');
const modal = document.getElementById('destination-modal');
const modalOverlay = modal.querySelector('.modal-overlay');
const modalClose = modal.querySelector('.modal-close');
const modalTitle = document.getElementById('modal-title');
const modalImage = document.getElementById('modal-image');
const modalDescription = document.getElementById('modal-description');
const modalExperiences = document.getElementById('modal-experiences');

destinationCards.forEach(card => {
  card.addEventListener('click', () => {
    const destination = card.getAttribute('data-destination');
    const data = destinationsData[destination];

    modalTitle.textContent = data.title;
    modalImage.src = data.image;
    modalImage.alt = data.title;
    modalDescription.textContent = data.description;

    modalExperiences.innerHTML = '';
    data.experiences.forEach(exp => {
      const li = document.createElement('li');
      li.textContent = exp;
      modalExperiences.appendChild(li);
    });

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    localStorage.setItem('lastViewedDestination', destination);
  });
});

const closeModal = () => {
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
};

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    closeModal();
  }
});

const lastViewed = localStorage.getItem('lastViewedDestination');
if (lastViewed) {
  console.log(`Welcome back! You last viewed: ${lastViewed.toUpperCase()}`);
}

// ================================================
// CULTURE SLIDER
// ================================================
const cultureSlider = document.querySelector('.culture-slider');
const sliderTrack = cultureSlider.querySelector('.slider-track');
const prevBtn = cultureSlider.querySelector('.prev-btn');
const nextBtn = cultureSlider.querySelector('.next-btn');
const slides = cultureSlider.querySelectorAll('.culture-slide');

let currentSlideIndex = 0;
const slideWidth = 420;

const updateSliderPosition = () => {
  const offset = -currentSlideIndex * slideWidth;
  sliderTrack.style.transform = `translateX(${offset}px)`;
};

nextBtn.addEventListener('click', () => {
  if (currentSlideIndex < slides.length - 3) {
    currentSlideIndex++;
    updateSliderPosition();
  }
});

prevBtn.addEventListener('click', () => {
  if (currentSlideIndex > 0) {
    currentSlideIndex--;
    updateSliderPosition();
  }
});

// ================================================
// VIDEO EXPERIENCE
// ================================================
const experienceVideo = document.getElementById('experience-video');
const videoPlayBtn = document.getElementById('video-play-btn');

videoPlayBtn.addEventListener('click', () => {
  experienceVideo.play();
  videoPlayBtn.classList.add('hidden');
});

experienceVideo.addEventListener('play', () => {
  videoPlayBtn.classList.add('hidden');
});

experienceVideo.addEventListener('pause', () => {
  videoPlayBtn.classList.remove('hidden');
});

experienceVideo.addEventListener('ended', () => {
  videoPlayBtn.classList.remove('hidden');
});

// ================================================
// GALLERY SLIDER
// ================================================
const galleryTrack = document.querySelector('.gallery-track');
const gallerySlides = document.querySelectorAll('.gallery-slide');
const galleryPrevBtn = document.querySelector('.gallery-prev');
const galleryNextBtn = document.querySelector('.gallery-next');
const galleryDots = document.querySelector('.gallery-dots');

let currentGalleryIndex = 0;

gallerySlides.forEach((_, index) => {
  const dot = document.createElement('button');
  dot.classList.add('gallery-dot');
  if (index === 0) dot.classList.add('active');
  dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
  dot.addEventListener('click', () => {
    currentGalleryIndex = index;
    updateGalleryPosition();
  });
  galleryDots.appendChild(dot);
});

const updateGalleryPosition = () => {
  const offset = -currentGalleryIndex * 100;
  galleryTrack.style.transform = `translateX(${offset}%)`;

  document.querySelectorAll('.gallery-dot').forEach((dot, index) => {
    if (index === currentGalleryIndex) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
};

galleryNextBtn.addEventListener('click', () => {
  if (currentGalleryIndex < gallerySlides.length - 1) {
    currentGalleryIndex++;
  } else {
    currentGalleryIndex = 0;
  }
  updateGalleryPosition();
});

galleryPrevBtn.addEventListener('click', () => {
  if (currentGalleryIndex > 0) {
    currentGalleryIndex--;
  } else {
    currentGalleryIndex = gallerySlides.length - 1;
  }
  updateGalleryPosition();
});

let galleryAutoplayInterval = setInterval(() => {
  if (currentGalleryIndex < gallerySlides.length - 1) {
    currentGalleryIndex++;
  } else {
    currentGalleryIndex = 0;
  }
  updateGalleryPosition();
}, 5000);

[galleryPrevBtn, galleryNextBtn].forEach(btn => {
  btn.addEventListener('click', () => {
    clearInterval(galleryAutoplayInterval);
    galleryAutoplayInterval = setInterval(() => {
      if (currentGalleryIndex < gallerySlides.length - 1) {
        currentGalleryIndex++;
      } else {
        currentGalleryIndex = 0;
      }
      updateGalleryPosition();
    }, 5000);
  });
});

// ================================================
// PARALLAX EFFECT FOR HERO
// ================================================
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const heroVideo = document.querySelector('.hero-video');
  if (heroVideo) {
    heroVideo.style.transform = `translate(-50%, -50%) scale(1.1) translateY(${scrolled * 0.5}px)`;
  }
});

// ================================================
// CONSOLE WELCOME MESSAGE
// ================================================
console.log('%c🌴 EXPERIENCE SRI LANKA 🌴', 'font-size: 20px; font-weight: bold; color: #1a8c3e;');
console.log('%cWelcome to an immersive travel journey through the Pearl of the Indian Ocean', 'font-size: 14px; color: #666;');
console.log('%cBuilt with HTML, CSS, and JavaScript', 'font-size: 12px; color: #999;');

// ================================================
// END OF SCRIPT
// ================================================

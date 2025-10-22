<<<<<<< HEAD
document.addEventListener('DOMContentLoaded', () => {
  console.log('script.js loaded and DOMContentLoaded fired.');
  // Utility selectors
  const q = (selector) => document.querySelector(selector);
  const qa = (selector) => document.querySelectorAll(selector);

  // Mobile navigation toggle
  const navToggle = q('#navToggle');
  const mainNav = q('.nav');
  navToggle?.addEventListener('click', () => {
    mainNav.style.display = mainNav.style.display === 'flex' ? '' : 'flex';
  });

  // Lightbox functionality for portfolio
  const lightbox = q('#lightbox');
  const lightboxImg = q('.lightbox-img');
  const lightboxClose = q('.lightbox-close');
  const portfolioItems = qa('.portfolio-item');

  portfolioItems.forEach(item => {
    const openLightbox = () => {
      const src = item.querySelector('img').src;
      if (lightbox && lightboxImg) {
        lightboxImg.src = src;
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      }
    };
    item.addEventListener('click', openLightbox);
    item.addEventListener('keydown', (e) => { if (e.key === 'Enter') openLightbox(); });
  });

  const closeLightbox = () => {
    if (lightbox) {
      lightbox.style.display = 'none';
      document.body.style.overflow = '';
    }
  };

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  // Booking form submit with EmailJS
  const bookingForm = q('#bookingForm');
  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    // --- IMPORTANT: Replace with your actual EmailJS details ---
    const serviceID = 'service_j6kud69';
    const templateID = 'template_uu3ekge';
    const userID = 'ySovE-RPs6UgJTE3u';
    // ---------------------------------------------------------

    emailjs.sendForm(serviceID, templateID, bookingForm, userID)
      .then(() => {
        alert('Thank you! Your booking request has been sent successfully. We will contact you shortly.');
        bookingForm.reset();
      }, (err) => {
        alert('Oops! Something went wrong. Please try again.\n' + JSON.stringify(err));
      });
  });

  // Footer year
  const yearSpan = q('#year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Smooth scrolling for internal links (if you add any)
  qa('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = anchor.getAttribute('href');
      if (href.length > 1 && q(href)) {
        e.preventDefault();
        q(href).scrollIntoView({ behavior: 'smooth', block: 'start' });
        // close mobile nav when clicking a link
        if (window.innerWidth < 768 && mainNav) mainNav.style.display = '';
      }
    });
  });

  // Accessibility: close lightbox with Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.style.display === 'flex') {
      closeLightbox();
    }
  });

  // Hero Slideshow functionality
  const heroSlideshow = q('.hero-slideshow');
  console.log('heroSlideshow element:', heroSlideshow);
  if (heroSlideshow) {
    const slideshowImages = [
      'images/%40%20SA%20SHARP%20PRODUCTIONS%20_04_06_Shilda&Joseph_Abule%4070-3.jpg',
      'images/%40%20SA%20SHARP%20PRODUCTIONS%20_04_06_Shilda&Joseph_Abule%4070-4.jpg',
      'images/%40%20SA%20SHARP%20PRODUCTIONS%20_04_06_Shilda&Joseph_Abule%4070-6.jpg',
      'images/%40%20SA%20SHARP%20PRODUCTIONS%20_04_06_Shilda&Joseph_Abule%4070-9.jpg',
      'images/%40%20SA%20SHARP%20PRODUCTIONS%20_04_06_Shilda&Joseph_Abule%4070-15.jpg',
      'images/%40%20SA%20SHARP%20PRODUCTIONS%20_04_06_Shilda&Joseph_Abule%4070-16.jpg',
      'images/%40%20SA%20SHARP%20PRODUCTIONS%20_04_06_Shilda&Joseph_Abule%4070-45.jpg',
      'images/%40%20SA%20SHARP%20PRODUCTIONS%20_04_06_Shilda&Joseph_Abule%4070-313.jpg',
      'images/1I2A5260.jpg',
      'images/1i2a5274.jpg',
      'images/Custom%20build%40%20SA%20SHARP%20PRODUCTIONS%20_0120.jpg',
      'images/Custom%20build%40%20SA%20SHARP%20PRODUCTIONS%20_0126.jpg',
      'images/Drape%20%40%20SA%20SHARP%20PRODUCTIONS%202A5234.jpg',
      'images/floor%20%40%20SA%20SHARP%20PRODUCTIONS%20_2304.JPG',
      'images/IMG_4475%20(1).JPEG',
      'images/IMG_4475.JPEG',
      'images/IMG_4476.JPEG',
      'images/lightinh%40%20SA%20SHARP%20PRODUCTIONS%20_2301.JPG'
    ];

    let currentSlide = 0;

    // Preload images and add them to the DOM
    console.log('Attempting to create and append slideshow images.');
    slideshowImages.forEach((src, index) => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = `Background slide ${index + 1}`;
      if (index === 0) img.classList.add('active'); // Make the first image active
      heroSlideshow.appendChild(img);
      console.log(`Image ${index} appended:`, img);
    });

    setInterval(() => {
      const images = qa('.hero-slideshow img');
      if (images.length === 0) return; // Prevent errors if no images were added

      images[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % images.length;
      images[currentSlide].classList.add('active');
    }, 5000); // Change image every 5 seconds
  }
=======
document.addEventListener('DOMContentLoaded', () => {
  // Utility selectors
  const q = (selector) => document.querySelector(selector);
  const qa = (selector) => document.querySelectorAll(selector);

  // Mobile navigation toggle
  const navToggle = q('#navToggle');
  const mainNav = q('.nav');
  navToggle?.addEventListener('click', () => {
    mainNav.style.display = mainNav.style.display === 'flex' ? '' : 'flex';
  });

  // Lightbox functionality for portfolio
  const lightbox = q('#lightbox');
  const lightboxImg = q('.lightbox-img');
  const lightboxClose = q('.lightbox-close');
  const portfolioItems = qa('.portfolio-item');

  portfolioItems.forEach(item => {
    const openLightbox = () => {
      const src = item.querySelector('img').src;
      if (lightbox && lightboxImg) {
        lightboxImg.src = src;
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      }
    };
    item.addEventListener('click', openLightbox);
    item.addEventListener('keydown', (e) => { if (e.key === 'Enter') openLightbox(); });
  });

  const closeLightbox = () => {
    if (lightbox) {
      lightbox.style.display = 'none';
      document.body.style.overflow = '';
    }
  };

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  // Booking form submit with EmailJS
  const bookingForm = q('#bookingForm');
  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    // --- IMPORTANT: Replace with your actual EmailJS details ---
    const serviceID = 'service_j6kud69';
    const templateID = 'template_uu3ekge';
    const userID = 'ySovE-RPs6UgJTE3u';
    // ---------------------------------------------------------

    emailjs.sendForm(serviceID, templateID, bookingForm, userID)
      .then(() => {
        alert('Thank you! Your booking request has been sent successfully. We will contact you shortly.');
        bookingForm.reset();
      }, (err) => {
        alert('Oops! Something went wrong. Please try again.\n' + JSON.stringify(err));
      });
  });

  // Footer year
  const yearSpan = q('#year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Smooth scrolling for internal links (if you add any)
  qa('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = anchor.getAttribute('href');
      if (href.length > 1 && q(href)) {
        e.preventDefault();
        q(href).scrollIntoView({ behavior: 'smooth', block: 'start' });
        // close mobile nav when clicking a link
        if (window.innerWidth < 768 && mainNav) mainNav.style.display = '';
      }
    });
  });

  // Accessibility: close lightbox with Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.style.display === 'flex') {
      closeLightbox();
    }
  });
>>>>>>> 7972ff282e61e8f05fcb9e42d9ba5f33e0d9cabd
});
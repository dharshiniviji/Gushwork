/**
 * MANGALAM HDPE PIPES - script.js
 * Handles: Sticky Header, Image Carousel + Zoom, FAQ, Tabs, App Carousel, Testimonials
 */

document.addEventListener('DOMContentLoaded', function () {

  /* =============================================
     1. STICKY HEADER
     - Appears when scrolled past first fold (main nav)
     - Disappears when scrolling back to top
     ============================================= */
  const stickyHeader = document.getElementById('stickyHeader');
  const mainNav = document.getElementById('mainNav');

  let lastScrollY = window.scrollY;

  function handleStickyHeader() {
    const mainNavBottom = mainNav.getBoundingClientRect().bottom;
    const currentScrollY = window.scrollY;

    if (mainNavBottom < 0) {
      // Scrolled past main nav — show sticky header
      stickyHeader.classList.add('visible');
    } else {
      // Still in first fold — hide sticky header
      stickyHeader.classList.remove('visible');
    }

    lastScrollY = currentScrollY;
  }

  window.addEventListener('scroll', handleStickyHeader, { passive: true });


  /* =============================================
     2. HAMBURGER MOBILE MENU
     ============================================= */
  const hamburger = document.getElementById('hamburger');
  const hamburger2 = document.getElementById('hamburger2');
  const mobileMenu = document.getElementById('mobileMenu');

  function toggleMenu() {
    mobileMenu.classList.toggle('open');
  }
  if (hamburger) hamburger.addEventListener('click', toggleMenu);
  if (hamburger2) hamburger2.addEventListener('click', toggleMenu);


  /* =============================================
     3. PRODUCT IMAGE CAROUSEL + ZOOM
     ============================================= */
  const slides = document.querySelectorAll('.carousel-slide');
  const thumbs = document.querySelectorAll('.thumb');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  let currentSlide = 0;

  function goToSlide(index) {
    // Deactivate all
    slides.forEach(s => s.classList.remove('active'));
    thumbs.forEach(t => t.classList.remove('active'));
    // Activate current
    slides[index].classList.add('active');
    thumbs[index].classList.add('active');
    currentSlide = index;
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      let newIndex = currentSlide - 1;
      if (newIndex < 0) newIndex = slides.length - 1;
      goToSlide(newIndex);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      let newIndex = currentSlide + 1;
      if (newIndex >= slides.length) newIndex = 0;
      goToSlide(newIndex);
    });
  }

  // Thumbnail click
  thumbs.forEach(function (thumb) {
    thumb.addEventListener('click', function () {
      const index = parseInt(thumb.getAttribute('data-index'));
      goToSlide(index);
    });
  });

  /* =============================================
     3b. ZOOM EFFECT ON CAROUSEL
     - Tracks mouse position, moves zoomed image
     ============================================= */
  slides.forEach(function (slide) {
    const zoomImg = slide.querySelector('.zoom-img');
    if (!zoomImg) return;

    slide.addEventListener('mousemove', function (e) {
      const rect = slide.getBoundingClientRect();
      // Mouse position as percentage within the slide
      const xPercent = (e.clientX - rect.left) / rect.width;
      const yPercent = (e.clientY - rect.top) / rect.height;
      // Move the zoomed image so it follows mouse
      // zoomed image is 200% size, so max offset is -100%
      const translateX = -xPercent * 100;
      const translateY = -yPercent * 100;
      zoomImg.style.transform = 'translate(' + translateX + '%, ' + translateY + '%)';
    });
  });


  /* =============================================
     4. MANUFACTURING PROCESS TABS
     ============================================= */
  const tabBtns = document.querySelectorAll('.tab-btn');

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      // In a real implementation, swap process-content based on tab
    });
  });


  /* =============================================
     5. APPLICATIONS CAROUSEL
     ============================================= */
  const appTrack = document.getElementById('appTrack');
  const appPrev = document.getElementById('appPrev');
  const appNext = document.getElementById('appNext');

  let appOffset = 0;
  const appCardWidth = 296; // 280px card + 16px gap

  function getMaxAppOffset() {
    if (!appTrack) return 0;
    const totalCards = appTrack.children.length;
    const visibleCards = Math.floor(appTrack.parentElement.offsetWidth / appCardWidth);
    return Math.max(0, (totalCards - visibleCards) * appCardWidth);
  }

  if (appPrev) {
    appPrev.addEventListener('click', function () {
      appOffset = Math.max(0, appOffset - appCardWidth);
      appTrack.style.transform = 'translateX(-' + appOffset + 'px)';
    });
  }
  if (appNext) {
    appNext.addEventListener('click', function () {
      appOffset = Math.min(getMaxAppOffset(), appOffset + appCardWidth);
      appTrack.style.transform = 'translateX(-' + appOffset + 'px)';
    });
  }


  /* =============================================
     6. TESTIMONIALS AUTO-SCROLL
     ============================================= */
  const testimonialsTrack = document.getElementById('testimonialsTrack');
  let testimonialOffset = 0;
  const testimonialCardWidth = 320; // 300px + 20px gap

  function autoScrollTestimonials() {
    if (!testimonialsTrack) return;
    const total = testimonialsTrack.children.length;
    const maxOffset = (total - 1) * testimonialCardWidth;
    testimonialOffset += testimonialCardWidth;
    if (testimonialOffset > maxOffset) testimonialOffset = 0;
    testimonialsTrack.style.transform = 'translateX(-' + testimonialOffset + 'px)';
  }

  setInterval(autoScrollTestimonials, 3500);


  /* =============================================
     7. FAQ ACCORDION
     ============================================= */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    const btn = item.querySelector('.faq-q');
    const arrow = item.querySelector('.faq-arrow');
    if (!btn) return;

    btn.addEventListener('click', function () {
      const isOpen = item.classList.contains('open');
      // Close all
      faqItems.forEach(function (fi) {
        fi.classList.remove('open');
        const a = fi.querySelector('.faq-arrow');
        if (a) a.innerHTML = '&#x2228;';
      });
      // Toggle current
      if (!isOpen) {
        item.classList.add('open');
        if (arrow) arrow.innerHTML = '&#x2227;';
      }
    });
  });


  /* =============================================
     8. SMOOTH SCROLL FOR ANCHOR LINKS
     ============================================= */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  /* =============================================
     9. TOUCH SWIPE SUPPORT FOR CAROUSELS
     ============================================= */
  function addSwipeSupport(element, onLeft, onRight) {
    if (!element) return;
    let startX = 0;

    element.addEventListener('touchstart', function (e) {
      startX = e.touches[0].clientX;
    }, { passive: true });

    element.addEventListener('touchend', function (e) {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) onLeft();
        else onRight();
      }
    }, { passive: true });
  }

  // Product carousel swipe
  const mainImgContainer = document.getElementById('mainImageContainer');
  addSwipeSupport(
    mainImgContainer,
    function () { // swipe left = next
      let newIndex = currentSlide + 1;
      if (newIndex >= slides.length) newIndex = 0;
      goToSlide(newIndex);
    },
    function () { // swipe right = prev
      let newIndex = currentSlide - 1;
      if (newIndex < 0) newIndex = slides.length - 1;
      goToSlide(newIndex);
    }
  );

  // App carousel swipe
  addSwipeSupport(
    appTrack,
    function () { if (appNext) appNext.click(); },
    function () { if (appPrev) appPrev.click(); }
  );

  /* =============================================
     10. MODALS
     - Modal 1: Download Full Technical Datasheet
     - Modal 2: Request a Quote
     ============================================= */
  const modal1Overlay = document.getElementById('modal1Overlay');
  const modal2Overlay = document.getElementById('modal2Overlay');
  const modal1Close   = document.getElementById('modal1Close');
  const modal2Close   = document.getElementById('modal2Close');
  const downloadBtn   = document.getElementById('downloadDatasheetBtn');
  const requestQuoteBtn = document.getElementById('requestQuoteBtn');

  // Open Modal 1 — Download Datasheet
  if (downloadBtn) {
    downloadBtn.addEventListener('click', function () {
      modal1Overlay.classList.add('active');
    });
  }

  // Open Modal 2 — Request a Quote (also "Get Custom Quote" button)
  document.querySelectorAll('#requestQuoteBtn, .btn-primary[data-modal="quote"]').forEach(function(btn) {
    btn.addEventListener('click', function () {
      modal2Overlay.classList.add('active');
    });
  });

  // Close Modal 1
  if (modal1Close) {
    modal1Close.addEventListener('click', function () {
      modal1Overlay.classList.remove('active');
    });
  }
  // Close Modal 2
  if (modal2Close) {
    modal2Close.addEventListener('click', function () {
      modal2Overlay.classList.remove('active');
    });
  }

  // Close on overlay click (outside modal box)
  [modal1Overlay, modal2Overlay].forEach(function(overlay) {
    if (!overlay) return;
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) overlay.classList.remove('active');
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      modal1Overlay && modal1Overlay.classList.remove('active');
      modal2Overlay && modal2Overlay.classList.remove('active');
    }
  });

  console.log('✅ Mangalam HDPE Pipes - All scripts loaded successfully');
});
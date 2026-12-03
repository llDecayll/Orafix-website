/**
 * OraFix Dental Care - Master Interactive Scripts
 * Pure Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  initAnniversaryBanner();
  initStickyHeader();
  initMobileNav();
  initAnimatedCounters();
  initFaqAccordion();
  initTestimonialSlider();
  initBackToTop();
  initBookingForms();
  initContactForms();
  initLeadTracking();
});

/* --------------------------------------------------------------------------
   1. Sticky Header
   -------------------------------------------------------------------------- */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* --------------------------------------------------------------------------
   2. Mobile Drawer Navigation
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const closeBtn = document.querySelector('.mobile-close-btn');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.drawer-backdrop');

  if (!toggleBtn || !drawer || !backdrop) return;

  function openDrawer() {
    drawer.classList.add('active');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('active');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  // Toggle submenus in mobile drawer
  const submenuToggles = drawer.querySelectorAll('.mobile-submenu-toggle');
  submenuToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const parent = toggle.closest('.mobile-nav-item');
      const submenu = parent.querySelector('.mobile-submenu');
      if (submenu) {
        submenu.classList.toggle('open');
        toggle.textContent = submenu.classList.contains('open') ? '▲' : '▼';
      }
    });
  });
}

/* --------------------------------------------------------------------------
   3. Animated Counters
   -------------------------------------------------------------------------- */
function initAnimatedCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  if (!counters.length) return;

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counters.forEach(counter => {
          const target = +counter.getAttribute('data-count');
          const duration = 2000; // 2 seconds
          const stepTime = 20;
          const totalSteps = duration / stepTime;
          const stepIncrement = target / totalSteps;
          let current = 0;

          const timer = setInterval(() => {
            current += stepIncrement;
            if (current >= target) {
              counter.querySelector('.number-val').innerText = target.toLocaleString();
              clearInterval(timer);
            } else {
              counter.querySelector('.number-val').innerText = Math.floor(current).toLocaleString();
            }
          }, stepTime);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    observer.observe(statsSection);
  }
}

/* --------------------------------------------------------------------------
   4. FAQ Accordion
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // Close all other items in the same container
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
        }
      });

      // Toggle current item
      if (isOpen) {
        item.classList.remove('active');
      } else {
        item.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. Testimonials Slider / Carousel
   -------------------------------------------------------------------------- */
function initTestimonialSlider() {
  const track = document.querySelector('.testimonial-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.testimonial-prev');
  const nextBtn = document.querySelector('.testimonial-next');
  const dotsContainer = document.querySelector('.testimonial-dots');

  if (!track || !slides.length) return;

  let currentIndex = 0;
  let autoplayTimer = null;

  // Create dot indicators
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.classList.add('testimonial-dot');
      if (i === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Go to testimonial slide ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });
  }

  function updateDots() {
    if (!dotsContainer) return;
    const dots = dotsContainer.querySelectorAll('.testimonial-dot');
    dots.forEach((dot, i) => {
      if (i === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function goToSlide(index) {
    currentIndex = index;
    if (currentIndex >= slides.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = slides.length - 1;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    updateDots();
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoplay(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoplay(); });

  function startAutoplay() {
    autoplayTimer = setInterval(nextSlide, 5500);
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  startAutoplay();
}

/* --------------------------------------------------------------------------
   6. Back to Top Button
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const backBtn = document.querySelector('.back-to-top');
  if (!backBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backBtn.classList.add('visible');
    } else {
      backBtn.classList.remove('visible');
    }
  });

  backBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* --------------------------------------------------------------------------
   7. Appointment Booking Form Handling & Modals
   -------------------------------------------------------------------------- */
function initBookingForms() {
  const forms = document.querySelectorAll('.booking-form');
  const modal = document.getElementById('confirmation-modal');
  const closeBtn = document.querySelector('.modal-close-btn');
  const closeIcon = document.querySelector('.modal-close-icon');

  function showConfirmation(patientName, service, date) {
    if (!modal) {
      alert(`Thank you, ${patientName}! Your appointment for ${service || 'Dental Consultation'} on ${date || 'requested date'} has been received. Our clinic will contact you shortly.`);
      return;
    }
    const nameSpan = modal.querySelector('.modal-patient-name');
    const detailSpan = modal.querySelector('.modal-appointment-detail');
    if (nameSpan) nameSpan.innerText = patientName;
    if (detailSpan) detailSpan.innerText = `Treatment: ${service} | Preferred Date: ${date}`;
    modal.classList.add('active');
  }

  function closeModal() {
    if (modal) modal.classList.remove('active');
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (closeIcon) closeIcon.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = form.querySelector('input[name="name"]');
      const phoneInput = form.querySelector('input[name="phone"]');
      const serviceInput = form.querySelector('select[name="service"]') || form.querySelector('input[name="service"]');
      const dateInput = form.querySelector('input[name="date"]');

      const name = nameInput ? nameInput.value.trim() : 'Valued Patient';
      const phone = phoneInput ? phoneInput.value.trim() : '';
      const service = serviceInput ? serviceInput.value : 'Dental Consultation';
      const date = dateInput ? dateInput.value : 'Soon';

      if (!phone) {
        alert('Please enter a valid phone number for appointment confirmation.');
        return;
      }

      showConfirmation(name, service, date);

      // Push Google Tag Manager conversion event
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'generate_lead',
        lead_type: 'appointment_booking',
        treatment: service,
        preferred_date: date
      });

      form.reset();
    });
  });
}

/* --------------------------------------------------------------------------
   8. Contact Form Handling
   -------------------------------------------------------------------------- */
function initContactForms() {
  const contactForms = document.querySelectorAll('.contact-form');
  contactForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (form.querySelector('input[name="name"]')?.value || 'Friend').trim();
      alert(`Thank you ${name}! Your message has been sent successfully to OraFix Dental Care. We will reply to your enquiry shortly.`);

      // Push Google Tag Manager conversion event
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'generate_lead',
        lead_type: 'contact_form',
        patient_name: name
      });

      form.reset();
    });
  });
}

/* --------------------------------------------------------------------------
   9. Lead Interaction Tracking (Phone Calls & WhatsApp)
   -------------------------------------------------------------------------- */
function initLeadTracking() {
  document.addEventListener('click', (e) => {
    const target = e.target.closest('a');
    if (!target) return;
    const href = target.getAttribute('href') || '';
    if (href.startsWith('tel:')) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'phone_call_click',
        phone_number: href.replace('tel:', '')
      });
    } else if (href.includes('wa.me') || href.includes('whatsapp.com')) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'whatsapp_click'
      });
    }
  });
}

/* --------------------------------------------------------------------------
   10. Anniversary Notification Banner & Learn More Popup
   -------------------------------------------------------------------------- */
function initAnniversaryBanner() {
  const bookHref = document.getElementById('book-appointment')
    ? '#book-appointment'
    : 'appointment.html';

  if (!sessionStorage.getItem('orafix_anniversary_banner_dismissed')) {
    const banner = document.createElement('div');
    banner.className = 'anniversary-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Anniversary Special Announcement');
    banner.innerHTML = `
      <div class="container anniversary-banner-inner">
        <span class="anniversary-badge"><i class="fa-solid fa-gift"></i> Anniversary Special</span>
        <span class="anniversary-text">
          Celebrating our Anniversary on the <strong>7th</strong> — Get <strong>50% OFF</strong> on Consultation &amp; Cleaning!
        </span>
        <div class="anniversary-actions">
          <a href="${bookHref}" class="anniversary-btn anniversary-btn-primary">
            <i class="fa-regular fa-calendar-check"></i> Book Appointment
          </a>
          <a href="tel:+917338339481" class="anniversary-btn anniversary-btn-outline">
            <i class="fa-solid fa-phone"></i> Call Us Now
          </a>
          <button type="button" class="anniversary-btn anniversary-btn-learn" id="anniversary-learn-more-btn">
            Learn More
          </button>
        </div>
      </div>
      <button type="button" class="anniversary-close" aria-label="Dismiss announcement">&times;</button>
    `;

    const topBar = document.querySelector('.top-bar');
    if (topBar && topBar.parentNode) {
      topBar.parentNode.insertBefore(banner, topBar);
    } else {
      document.body.insertBefore(banner, document.body.firstChild);
    }

    const dismissBtn = banner.querySelector('.anniversary-close');
    if (dismissBtn) {
      dismissBtn.addEventListener('click', () => {
        banner.remove();
        sessionStorage.setItem('orafix_anniversary_banner_dismissed', '1');
      });
    }
  }

  const modal = document.createElement('div');
  modal.id = 'anniversary-modal';
  modal.className = 'modal-overlay';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'anniversary-modal-title');
  modal.innerHTML = `
    <div class="modal-container anniversary-modal-container">
      <button type="button" class="modal-close-icon anniversary-modal-close" aria-label="Close popup">&times;</button>
      <div class="anniversary-modal-badge">
        <i class="fa-solid fa-sparkles"></i> Anniversary Celebration on the 7th
      </div>
      <h3 id="anniversary-modal-title" class="anniversary-modal-title">
        50% OFF on Consultation &amp; Cleaning
      </h3>
      <p style="color: var(--text-body); font-size: 0.95rem; line-height: 1.6;">
        Join us in celebrating our Anniversary on the <strong>7th</strong> at OraFix Dental Care, HBR Layout, Bengaluru! Book your visit in advance to claim this limited-day offer.
      </p>
      <div class="anniversary-modal-highlight">
        <ul class="anniversary-modal-list">
          <li><i class="fa-solid fa-circle-check"></i><span><strong>50% Off Dental Consultation:</strong> Comprehensive oral exam &amp; personalized treatment plan with Dr. Sheema M.</span></li>
          <li><i class="fa-solid fa-circle-check"></i><span><strong>50% Off Teeth Cleaning:</strong> Gentle ultrasonic scaling &amp; polishing for a brighter, healthier smile.</span></li>
          <li><i class="fa-solid fa-circle-check"></i><span><strong>Valid on the 7th:</strong> Limited slots available — reserve online or call us now to lock in your slot.</span></li>
        </ul>
      </div>
      <div class="anniversary-modal-actions">
        <a href="${bookHref}" class="btn btn-primary anniversary-modal-book">
          <i class="fa-regular fa-calendar-check"></i> Book Appointment
        </a>
        <a href="tel:+917338339481" class="btn btn-secondary">
          <i class="fa-solid fa-phone"></i> Call +91 73383 39481
        </a>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  function openAnniversaryModal() {
    modal.classList.add('active');
  }

  function closeAnniversaryModal() {
    modal.classList.remove('active');
  }

  const learnMoreBtn = document.getElementById('anniversary-learn-more-btn');
  if (learnMoreBtn) {
    learnMoreBtn.addEventListener('click', openAnniversaryModal);
  }

  const closeModalBtn = modal.querySelector('.anniversary-modal-close');
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeAnniversaryModal);
  }

  const bookBtn = modal.querySelector('.anniversary-modal-book');
  if (bookBtn && bookHref === '#book-appointment') {
    bookBtn.addEventListener('click', closeAnniversaryModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeAnniversaryModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeAnniversaryModal();
    }
  });
}

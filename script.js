/* ============================================
   BREW & BLISS CAFÉ — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Navbar Scroll Effect ---------- */
  const navbar = document.getElementById('navbar');
  if (navbar && !navbar.classList.contains('scrolled')) {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  /* ---------- Mobile Navigation ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
      if (navOverlay) navOverlay.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    if (navOverlay) {
      navOverlay.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    // Close mobile nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
        if (navOverlay) navOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- Scroll Reveal Animation ---------- */
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach((el, index) => {
      el.style.transitionDelay = `${index % 4 * 0.1}s`;
      revealObserver.observe(el);
    });
  }

  /* ---------- Menu Filter Tabs ---------- */
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuItems = document.querySelectorAll('.menu-item');

  if (menuTabs.length > 0 && menuItems.length > 0) {
    menuTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Update active tab
        menuTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const filter = tab.dataset.filter;

        menuItems.forEach(item => {
          if (filter === 'all' || item.dataset.category === filter) {
            item.style.display = 'flex';
            item.style.animation = 'fadeInUp 0.5s ease-out forwards';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  /* ---------- Booking Form ---------- */
  const bookingForm = document.getElementById('bookingForm');
  const formSuccess = document.getElementById('formSuccess');

  if (bookingForm && formSuccess) {
    // Set minimum date to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.setAttribute('min', today);
    }

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple validation visual feedback
      const requiredFields = bookingForm.querySelectorAll('[required]');
      let isValid = true;

      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          field.style.borderColor = '#e74c3c';
          isValid = false;
        } else {
          field.style.borderColor = '';
        }
      });

      if (!isValid) return;

      // Show success message
      bookingForm.style.display = 'none';
      formSuccess.classList.add('show');

      // Reset form after 5 seconds
      setTimeout(() => {
        bookingForm.reset();
        bookingForm.style.display = 'block';
        formSuccess.classList.remove('show');
      }, 5000);
    });
  }

  /* ---------- Smooth Scroll for Hash Links ---------- */
  document.querySelectorAll('a[href*="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      // Only handle same-page hash links
      if (href.startsWith('#') || (href.includes('#') && href.split('#')[0] === '' )) {
        const targetId = href.split('#')[1];
        const target = document.getElementById(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---------- URL Hash Handling (for cross-page links) ---------- */
  if (window.location.hash) {
    const targetId = window.location.hash.substring(1);
    const target = document.getElementById(targetId);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }

    // Auto-activate menu tab if hash matches a category
    const categoryMap = { coffee: 'tab-coffee', snacks: 'tab-snacks', desserts: 'tab-desserts' };
    if (categoryMap[targetId]) {
      const tab = document.getElementById(categoryMap[targetId]);
      if (tab) tab.click();
    }
  }

});

/* ---------- Global: Menu Filter from Category Cards ---------- */
function filterMenu(category) {
  const menuSection = document.getElementById('full-menu');
  if (menuSection) {
    menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      const tab = document.querySelector(`[data-filter="${category}"]`);
      if (tab) tab.click();
    }, 500);
  }
}

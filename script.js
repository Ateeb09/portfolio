document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // INITIAL THEME SETTING
  // ==========================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const currentTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
  
  document.documentElement.setAttribute('data-theme', currentTheme);
  themeToggleBtn.innerHTML = `<i data-lucide="${currentTheme === 'dark' ? 'sun' : 'moon'}"></i>`;

  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ==========================================
  // LIGHT/DARK THEME TOGGLE
  // ==========================================
  themeToggleBtn.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Replace theme icon and redraw
    themeToggleBtn.innerHTML = `<i data-lucide="${newTheme === 'dark' ? 'sun' : 'moon'}"></i>`;
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  });

  // ==========================================
  // MOBILE NAVIGATION MENU
  // ==========================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinksContainer = document.getElementById('nav-links');

  mobileMenuBtn.addEventListener('click', () => {
    navLinksContainer.classList.toggle('active');
    const isActive = navLinksContainer.classList.contains('active');
    
    mobileMenuBtn.innerHTML = `<i data-lucide="${isActive ? 'x' : 'menu'}"></i>`;
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  });

  // Close mobile menu when clicking a link
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinksContainer.classList.remove('active');
      mobileMenuBtn.innerHTML = `<i data-lucide="menu"></i>`;
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
    });
  });

  // ==========================================
  // ACTIVE NAV LINK HIGHLIGHT & SCROLL SPY
  // ==========================================
  const sections = document.querySelectorAll('section');
  
  const scrollSpyOptions = {
    root: null,
    threshold: 0.15,
    rootMargin: '-80px 0px 0px 0px'
  };

  const scrollSpyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, scrollSpyOptions);

  sections.forEach(section => {
    scrollSpyObserver.observe(section);
  });

  // ==========================================
  // SKILLS ANIMATION ON SCROLL
  // ==========================================
  const skillBars = document.querySelectorAll('.skill-progress-fill');
  
  const skillsObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const level = fill.getAttribute('data-level');
        fill.style.width = level;
        skillsObserver.unobserve(fill); // Stop observing after animation triggers
      }
    });
  }, skillsObserverOptions);

  skillBars.forEach(bar => {
    skillsObserver.observe(bar);
  });

  // ==========================================
  // PROJECTS CATEGORY FILTER
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-categories').split(' ');
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease';
            card.style.opacity = '1';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ==========================================
  // DYNAMIC MODAL FOR DIAGRAM PREVIEWS
  // ==========================================
  const modal = document.getElementById('diagram-modal');
  const modalImg = document.getElementById('modal-img');
  const modalCaption = document.getElementById('modal-caption');
  const modalClose = document.getElementById('modal-close');
  const previewBtns = document.querySelectorAll('.btn-preview-diagram');

  previewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const imagePath = btn.getAttribute('data-image');
      const captionText = btn.getAttribute('data-caption');

      modalImg.setAttribute('src', imagePath);
      modalCaption.textContent = captionText;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden'; // Disable page scrolling
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Re-enable scrolling
    setTimeout(() => {
      modalImg.setAttribute('src', '');
      modalCaption.textContent = '';
    }, 300);
  }

  modalClose.addEventListener('click', closeModal);
  
  // Close modal when clicking outside content
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // ==========================================
  // BACK TO TOP BUTTON
  // ==========================================
  const scrollTopBtn = document.getElementById('scroll-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ==========================================
  // CONTACT FORM MOCK HANDLING
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending...';

      // Simulate network request
      setTimeout(() => {
        submitBtn.innerHTML = 'Message Sent!';
        submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)'; // Green feedback
        contactForm.reset();

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = ''; // Restore original style
        }, 3000);
      }, 1500);
    });
  }
});

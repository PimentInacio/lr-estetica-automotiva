/**
 * LR Estética Automotiva - Main JavaScript (v2 - Vanilla JS)
 * Clean, modern and responsive interactive functionality
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 2. Header Scroll Effect
  const header = document.getElementById('main-header');
  
  const handleScroll = () => {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.remove('bg-transparent', 'py-6');
      header.classList.add('border-b', 'border-gold-main/10', 'bg-dark-bg/85', 'py-4', 'backdrop-blur-md', 'shadow-lg', 'shadow-black/20');
    } else {
      header.classList.remove('border-b', 'border-gold-main/10', 'bg-dark-bg/85', 'py-4', 'backdrop-blur-md', 'shadow-lg', 'shadow-black/20');
      header.classList.add('bg-transparent', 'py-6');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check

  // 3. Mobile Menu Navigation Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  const toggleMobileMenu = (open) => {
    if (!mobileMenuDrawer) return;
    const isOpen = open !== undefined ? open : mobileMenuDrawer.classList.contains('hidden');
    
    if (isOpen) {
      mobileMenuDrawer.classList.remove('hidden');
      menuIconOpen?.classList.add('hidden');
      menuIconClose?.classList.remove('hidden');
      mobileMenuBtn?.setAttribute('aria-label', 'Fechar menu');
    } else {
      mobileMenuDrawer.classList.add('hidden');
      menuIconOpen?.classList.remove('hidden');
      menuIconClose?.classList.add('hidden');
      mobileMenuBtn?.setAttribute('aria-label', 'Abrir menu');
    }
  };

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
  }

  // Close mobile drawer when clicking links
  document.querySelectorAll('#mobile-menu-drawer a, #mobile-menu-drawer button').forEach(el => {
    el.addEventListener('click', () => {
      toggleMobileMenu(false);
    });
  });

  // 4. WhatsApp Modal & Floating Button Logic
  const whatsappModal = document.getElementById('whatsapp-modal');
  const whatsappOverlay = document.getElementById('whatsapp-modal-overlay');
  const whatsappPopupCard = document.getElementById('whatsapp-popup-card');
  const closeWhatsappBtn = document.getElementById('close-whatsapp-modal');
  const whatsappFloatBtn = document.getElementById('whatsapp-float-btn');

  const openWhatsappModal = () => {
    if (!whatsappModal) return;
    whatsappModal.classList.remove('hidden');
    whatsappModal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    // Hide floating button when modal is open
    if (whatsappFloatBtn) {
      whatsappFloatBtn.classList.add('scale-0', 'opacity-0', 'pointer-events-none');
      whatsappFloatBtn.classList.remove('scale-100', 'opacity-100');
    }

    // Trigger smooth entrance animation
    setTimeout(() => {
      whatsappOverlay?.classList.add('opacity-100');
      whatsappPopupCard?.classList.remove('translate-y-full', 'opacity-0');
      whatsappPopupCard?.classList.add('translate-y-0', 'opacity-100');
    }, 10);
  };

  const closeWhatsappModal = () => {
    if (!whatsappModal) return;
    
    whatsappOverlay?.classList.remove('opacity-100');
    whatsappPopupCard?.classList.remove('translate-y-0', 'opacity-100');
    whatsappPopupCard?.classList.add('translate-y-full', 'opacity-0');

    setTimeout(() => {
      whatsappModal.classList.add('hidden');
      whatsappModal.classList.remove('flex');
      document.body.style.overflow = '';

      // Restore floating button
      if (whatsappFloatBtn) {
        whatsappFloatBtn.classList.remove('scale-0', 'opacity-0', 'pointer-events-none');
        whatsappFloatBtn.classList.add('scale-100', 'opacity-100');
      }
    }, 250);
  };

  // Attach WhatsApp modal triggers
  document.querySelectorAll('[data-open-whatsapp]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openWhatsappModal();
    });
  });

  if (whatsappFloatBtn) {
    whatsappFloatBtn.addEventListener('click', openWhatsappModal);
  }

  if (closeWhatsappBtn) {
    closeWhatsappBtn.addEventListener('click', closeWhatsappModal);
  }

  if (whatsappOverlay) {
    whatsappOverlay.addEventListener('click', (e) => {
      if (e.target === whatsappOverlay) {
        closeWhatsappModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && whatsappModal && !whatsappModal.classList.contains('hidden')) {
      closeWhatsappModal();
    }
  });

  // 6. Scroll Reveal Animations via Intersection Observer
  const revealElements = document.querySelectorAll('.reveal-fade-up, .reveal-fade-left, .reveal-fade-right, .reveal-scale');

  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach(el => el.classList.add('reveal-active'));
  }
});

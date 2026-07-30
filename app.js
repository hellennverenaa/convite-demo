document.addEventListener('DOMContentLoaded', () => {

  // Prevent scroll initially while envelope is visible
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';

  /* ==========================================================================
     1. ENVELOPE OPENING TRIGGER
     ========================================================================== */
  const envelopeOverlay = document.getElementById('envelopeOverlay');
  const envelope = document.getElementById('envelope');
  const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');
  const mainContent = document.getElementById('mainContent');
  const backToEnvelopeBtn = document.getElementById('backToEnvelopeBtn');

  function openEnvelope() {
    // 1. Play flap animation
    envelope.classList.add('open');
    
    // 2. Hide trigger button
    openEnvelopeBtn.style.opacity = '0';
    openEnvelopeBtn.style.pointerEvents = 'none';

    // 3. Wait for envelope folding animations to complete, then reveal site
    setTimeout(() => {
      // Reveal main content first so it is ready
      mainContent.classList.add('visible');
      envelopeOverlay.classList.add('opened');
      
      // Allow scrolling
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';

      // Clean up overlay from DOM after transition completes to preserve performance
      setTimeout(() => {
        if (envelope.classList.contains('open')) {
          envelopeOverlay.style.display = 'none';
        }
      }, 1000);

    }, 1200);
  }

  function closeEnvelope() {
    // 1. Scroll back to top instantly
    window.scrollTo({ top: 0, behavior: 'instant' });

    // 2. Lock scrolling again
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    // 3. Make overlay active and display flex
    envelopeOverlay.style.display = 'flex';
    backToEnvelopeBtn.classList.remove('visible');

    // Force reflow
    void envelopeOverlay.offsetWidth;

    // 4. Reverse opacity and classes
    envelopeOverlay.classList.remove('opened');
    mainContent.classList.remove('visible');
    
    setTimeout(() => {
      envelope.classList.remove('open');
      openEnvelopeBtn.style.opacity = '1';
      openEnvelopeBtn.style.pointerEvents = 'auto';
    }, 400);
  }

  // Allow clicking button or the envelope itself to open
  openEnvelopeBtn.addEventListener('click', openEnvelope);
  envelope.addEventListener('click', (e) => {
    if (!envelope.classList.contains('open')) {
      openEnvelope();
    }
  });

  // Floating button close trigger
  backToEnvelopeBtn.addEventListener('click', closeEnvelope);

  // Monitor scroll to show/hide back-to-envelope floating button
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300 && mainContent.classList.contains('visible')) {
      backToEnvelopeBtn.classList.add('visible');
    } else {
      backToEnvelopeBtn.classList.remove('visible');
    }
  });


  /* ==========================================================================
     2. NAVIGATION & NAVBAR SCROLL EFFECT
     ========================================================================== */
  const navbar = document.querySelector('.navbar');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
  });

  // Close Mobile Menu on link click
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      mobileMenu.classList.remove('active');
    });
  });


  /* ==========================================================================
     3. COUNTDOWN TIMER
     ========================================================================== */
  // Date of wedding: June 26, 2027 at 16:00:00
  const weddingDate = new Date('2027-06-26T16:00:00').getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const diff = weddingDate - now;

    if (diff <= 0) {
      document.getElementById('days').textContent = '00';
      document.getElementById('hours').textContent = '00';
      document.getElementById('minutes').textContent = '00';
      document.getElementById('seconds').textContent = '00';
      
      // Update countdown subtitle to indicate the wedding has arrived
      const countdownTitle = document.querySelector('.countdown-title');
      if (countdownTitle) countdownTitle.textContent = 'O Grande Dia Chegou!';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  }

  // Initial call and run interval
  updateCountdown();
  setInterval(updateCountdown, 1000);


  /* ==========================================================================
     4. NOSSA HISTÓRIA (SCROLLYTELLING FALLBACK)
     ========================================================================== */
  // Check if native scroll-driven animations are supported
  const supportsScrollAnimations = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

  if (!supportsScrollAnimations) {
    // If not supported (e.g. Firefox, older Safari), we fall back to IntersectionObserver
    const chapters = document.querySelectorAll('.story-chapter');
    const slides = document.querySelectorAll('.story-image-slide');
    const chapterContents = document.querySelectorAll('.chapter-content');

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -20% 0px', // Trigger when card enters the viewport center
      threshold: 0.15
    };

    const storyObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const storyIndex = entry.target.getAttribute('data-story');
          
          // 1. Activate the corresponding text chapter styling
          chapterContents.forEach(content => content.classList.remove('active'));
          const currentContent = entry.target.querySelector('.chapter-content');
          if (currentContent) currentContent.classList.add('active');

          // 2. Crossfade to the corresponding image slide in sticky gallery
          slides.forEach(slide => {
            if (slide.getAttribute('data-story') === storyIndex) {
              slide.classList.add('active');
            } else {
              slide.classList.remove('active');
            }
          });
        }
      });
    }, observerOptions);

    chapters.forEach(chapter => {
      storyObserver.observe(chapter);
    });

    // Make first chapter content active initially for fallback
    if (chapterContents[0]) chapterContents[0].classList.add('active');
  } else {
    // If supported, we don't need JS toggling classes, native CSS handles the timelines.
    // However, we ensure the contents are set visible if CSS handles fade
    const chapterContents = document.querySelectorAll('.chapter-content');
    chapterContents.forEach(content => {
      content.style.opacity = '';
      content.style.transform = '';
    });
  }


  /* ==========================================================================
     5. PIX COPY TO CLIPBOARD
     ========================================================================== */
  const copyPixBtn = document.getElementById('copyPixBtn');
  const pixKeyValue = document.getElementById('pixKeyValue');
  const copyFeedback = document.getElementById('copyFeedback');

  copyPixBtn.addEventListener('click', () => {
    const key = pixKeyValue.textContent.trim();
    
    navigator.clipboard.writeText(key).then(() => {
      // Show success feedback toast
      copyFeedback.classList.add('show');
      
      // Temporarily style copy button
      const origText = copyPixBtn.querySelector('.btn-text').textContent;
      copyPixBtn.querySelector('.btn-text').textContent = 'Chave Copiada!';
      copyPixBtn.style.backgroundColor = 'var(--gold-dark)';

      setTimeout(() => {
        copyFeedback.classList.remove('show');
        copyPixBtn.querySelector('.btn-text').textContent = origText;
        copyPixBtn.style.backgroundColor = '';
      }, 2500);
    }).catch(err => {
      console.error('Erro ao copiar chave PIX: ', err);
      // Fallback selection copy
      const tempInput = document.createElement('input');
      tempInput.value = key;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      
      copyFeedback.classList.add('show');
      setTimeout(() => copyFeedback.classList.remove('show'), 2500);
    });
  });


  /* ==========================================================================
     6. RSVP FORM SUBMISSION (WITH MOCK LOADING & SUCCESS MODAL)
     ========================================================================== */
  const rsvpForm = document.getElementById('rsvpForm');
  const rsvpSubmitBtn = document.getElementById('rsvpSubmitBtn');
  const rsvpModal = document.getElementById('rsvpModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalOkBtn = document.getElementById('modalOkBtn');

  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Trigger mock loading state for premium feel
    rsvpSubmitBtn.classList.add('loading');
    rsvpSubmitBtn.disabled = true;

    // Gather form data
    const formData = {
      name: document.getElementById('fullName').value,
      phone: document.getElementById('phoneNumber').value,
      attending: document.querySelector('input[name="attendance"]:checked').value,
      restrictions: document.getElementById('dietRestrictions').value
    };

    console.log('RSVP Submitted Data:', formData);

    // Simulate server request (1.5 seconds)
    setTimeout(() => {
      // Remove loading state
      rsvpSubmitBtn.classList.remove('loading');
      rsvpSubmitBtn.disabled = false;

      // Customize modal text based on attendance selection
      const modalTitle = document.getElementById('modalTitle');
      const modalText = document.getElementById('modalText');
      
      if (formData.attending === 'sim') {
        modalTitle.textContent = 'Confirmação Recebida!';
        modalText.innerHTML = `Olá, <strong>${formData.name}</strong>. Sua presença foi registrada com sucesso! Mal podemos esperar para comemorar este dia tão especial com você em Santo Estêvão.`;
      } else {
        modalTitle.textContent = 'Agradecemos o carinho!';
        modalText.innerHTML = `Olá, <strong>${formData.name}</strong>. Que pena que não poderá comparecer! Agradecemos a sua resposta e o seu carinho por nós nesta etapa.`;
      }

      // Show modal
      rsvpModal.classList.add('active');

      // Reset form
      rsvpForm.reset();
      
      // Remove checked class styling from radio wrappers
      document.querySelectorAll('.rsvp-radio-label').forEach(label => {
        label.classList.remove('active');
      });

    }, 1500);
  });

  // Modal Close Events
  function closeModal() {
    rsvpModal.classList.remove('active');
  }

  modalCloseBtn.addEventListener('click', closeModal);
  modalOkBtn.addEventListener('click', closeModal);
  rsvpModal.addEventListener('click', (e) => {
    if (e.target === rsvpModal) {
      closeModal();
    }
  });

});

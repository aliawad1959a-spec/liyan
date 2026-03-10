// Golden Paw - Main JavaScript
// ===========================

document.addEventListener('DOMContentLoaded', function () {

  // ---- Navbar Scroll Effect ----
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // ---- Mobile Nav Toggle ----
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const spans = navToggle.querySelectorAll('span');
      spans.forEach(s => s.style.background = navLinks.classList.contains('open') ? 'var(--primary)' : 'var(--text-dark)');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // ---- Active Nav Link ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---- FAQ Accordion ----
  document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
      const answer = question.nextElementSibling;
      const isOpen = question.classList.contains('active');

      // Close all
      document.querySelectorAll('.faq-question').forEach(q => {
        q.classList.remove('active');
        q.nextElementSibling.classList.remove('open');
      });

      // Open clicked if it was closed
      if (!isOpen) {
        question.classList.add('active');
        answer.classList.add('open');
      }
    });
  });

  // ---- Booking Form ----
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      showSuccessModal();
    });
  }

  // ---- Success Modal ----
  function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
      modal.classList.add('active');
    }
  }

  window.closeModal = function () {
    const modal = document.getElementById('successModal');
    if (modal) {
      modal.classList.remove('active');
    }
  };

  // Close modal on overlay click
  const modalOverlay = document.getElementById('successModal');
  if (modalOverlay) {
    modalOverlay.addEventListener('click', function (e) {
      if (e.target === this) closeModal();
    });
  }

  // ---- Smooth Scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ---- Modal Functions ----
  window.openModal = function (modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
    }
  };

  window.closeModalById = function (modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
    }
  };

  // Close modals on overlay click
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function (e) {
      if (e.target === this) {
        this.classList.remove('active');
      }
    });
  });

  // Close modal with X button
  document.querySelectorAll('.modal-close').forEach(closeBtn => {
    closeBtn.addEventListener('click', function () {
      this.closest('.modal').classList.remove('active');
    });
  });

  // ---- ZOOM IN/OUT CONTROLS (SCREEN ZOOM) ----
  let currentZoom = 100; // Default 100%
  
  // Create zoom control panel
  const zoomControlPanel = document.createElement('div');
  zoomControlPanel.id = 'zoom-control';
  zoomControlPanel.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: var(--primary);
    padding: 12px 16px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    display: flex;
    gap: 10px;
    align-items: center;
    z-index: 999;
    font-family: 'Inter', sans-serif;
  `;
  
  // Zoom out button
  const zoomOutBtn = document.createElement('button');
  zoomOutBtn.innerHTML = '−';
  zoomOutBtn.title = 'Zoom Out';
  zoomOutBtn.style.cssText = `
    background: rgba(255,255,255,0.2);
    border: none;
    color: white;
    padding: 10px 14px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1.2rem;
    font-weight: bold;
    transition: all 0.3s ease;
  `;
  zoomOutBtn.onmouseover = () => zoomOutBtn.style.background = 'rgba(255,255,255,0.4)';
  zoomOutBtn.onmouseout = () => zoomOutBtn.style.background = 'rgba(255,255,255,0.2)';
  
  // Zoom display
  const zoomDisplay = document.createElement('span');
  zoomDisplay.innerHTML = '100%';
  zoomDisplay.style.cssText = `
    color: white;
    font-weight: bold;
    min-width: 50px;
    text-align: center;
  `;
  
  // Zoom in button
  const zoomInBtn = document.createElement('button');
  zoomInBtn.innerHTML = '+';
  zoomInBtn.title = 'Zoom In';
  zoomInBtn.style.cssText = `
    background: rgba(255,255,255,0.2);
    border: none;
    color: white;
    padding: 10px 14px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1.2rem;
    font-weight: bold;
    transition: all 0.3s ease;
  `;
  zoomInBtn.onmouseover = () => zoomInBtn.style.background = 'rgba(255,255,255,0.4)';
  zoomInBtn.onmouseout = () => zoomInBtn.style.background = 'rgba(255,255,255,0.2)';
  
  // Play click sound
  function playClickSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  }
  
  // Event listeners
  zoomOutBtn.addEventListener('click', () => {
    if (currentZoom > 80) {
      currentZoom -= 10;
      playClickSound();
      updateZoom();
    }
  });
  
  zoomInBtn.addEventListener('click', () => {
    if (currentZoom < 150) {
      currentZoom += 10;
      playClickSound();
      updateZoom();
    }
  });
  
  function updateZoom() {
    document.body.style.zoom = (currentZoom / 100);
    zoomDisplay.innerHTML = currentZoom + '%';
    localStorage.setItem('goldenpaw-zoom', currentZoom);
  }
  
  // Load saved zoom level
  const savedZoom = localStorage.getItem('goldenpaw-zoom');
  if (savedZoom) {
    currentZoom = parseInt(savedZoom);
    updateZoom();
  }
  
  zoomControlPanel.appendChild(zoomOutBtn);
  zoomControlPanel.appendChild(zoomDisplay);
  zoomControlPanel.appendChild(zoomInBtn);
  document.body.appendChild(zoomControlPanel);

  // ---- MARKETING VOICE MESSAGE ----
  const voiceMessageBtn = document.querySelector('[data-marketing-voice]');
  if (voiceMessageBtn) {
    voiceMessageBtn.addEventListener('click', () => {
      const message = "Welcome to Golden Paw, the premier luxury dog boarding and training center in Beverly Hills. We specialize in premium care for your beloved canine companions. Our state-of-the-art facilities feature climate-controlled suites, professional trainers, and 24/7 supervision. Whether your dog needs boarding, training, grooming, or spa services, Golden Paw is your trusted partner. We've cared for over 500 happy dogs and maintain a perfect 5-star rating. Your dog deserves the royal treatment. Book your dog's stay at Golden Paw today. Call us at 800-555-4887 or visit goldenpaw.com. Golden Paw - Where Every Dog Feels Like Royalty!";
      
      const utterance = new SpeechSynthesisUtterance(message);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      window.speechSynthesis.speak(utterance);
    });
  }

});

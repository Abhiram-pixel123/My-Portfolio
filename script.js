document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  /* ==========================================================================
     CUSTOM GLOWING CURSOR & TRAIL
     ========================================================================== */
  const cursorGlow = document.getElementById('cursorGlow');
  const cursorDot = document.getElementById('cursorDot');

  let mouseX = -100;
  let mouseY = -100;
  let cursorX = -100;
  let cursorY = -100;

  // Track mouse coordinates
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Position dot immediately
    cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
  });

  // Smooth trail animation loop
  function animateCursor() {
    // Linear interpolation for lagging trail effect
    const lerpFactor = 0.15;
    cursorX += (mouseX - cursorX) * lerpFactor;
    cursorY += (mouseY - cursorY) * lerpFactor;

    cursorGlow.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
    
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Add hover effect states
  const interactableElements = document.querySelectorAll('a, button, .project-card-3d, input, textarea, select');
  interactableElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
      cursorGlow.classList.add('hovered');
      cursorDot.classList.add('hovered');
    });
    element.addEventListener('mouseleave', () => {
      cursorGlow.classList.remove('hovered');
      cursorDot.classList.remove('hovered');
    });
  });

  /* ==========================================================================
     HERO TYPEWRITER ANIMATION
     ========================================================================== */
  const typewriterElement = document.getElementById('typewriter');
  const words = ['ML Practitioner', 'CSE Student', 'Problem Solver'];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      // Deleting characters
      typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Delete faster
    } else {
      // Typing characters
      typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120; // Normal typing speed
    }

    // Determine state changes
    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at full word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      // Cycle to next word
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typingSpeed);
  }

  // Init typewriter
  setTimeout(type, 1000);

  /* ==========================================================================
     BACKGROUND CANVAS PARTICLE SYSTEM
     ========================================================================== */
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');

  let particlesArray = [];
  const maxParticles = 90;

  // Resize canvas
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Mouse interactivity vector for canvas
  let canvasMouse = {
    x: null,
    y: null,
    radius: 130
  };

  window.addEventListener('mousemove', (e) => {
    canvasMouse.x = e.clientX;
    canvasMouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    canvasMouse.x = null;
    canvasMouse.y = null;
  });

  // Particle Class
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.7; // Speed scale x
      this.vy = (Math.random() - 0.5) * 0.7; // Speed scale y
      this.radius = Math.random() * 2.5 + 0.5;
    }

    update() {
      // Standard linear motion
      this.x += this.vx;
      this.y += this.vy;

      // Bounce constraints
      if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
      if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

      // Mouse interactivity (flee effect)
      if (canvasMouse.x != null && canvasMouse.y != null) {
        const dx = this.x - canvasMouse.x;
        const dy = this.y - canvasMouse.y;
        const distance = Math.hypot(dx, dy);

        if (distance < canvasMouse.radius) {
          const force = (canvasMouse.radius - distance) / canvasMouse.radius;
          const directionX = dx / distance;
          const directionY = dy / distance;
          
          // Gently push particle away from cursor
          this.x += directionX * force * 2;
          this.y += directionY * force * 2;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 180, 255, 0.4)';
      ctx.fill();
    }
  }

  // Initialize Particles
  function initParticles() {
    particlesArray = [];
    for (let i = 0; i < maxParticles; i++) {
      particlesArray.push(new Particle());
    }
  }
  initParticles();

  // Draw connecting webs
  function connectParticles() {
    const maxDistance = 115;
    for (let a = 0; a < particlesArray.length; a++) {
      for (let b = a + 1; b < particlesArray.length; b++) {
        const dx = particlesArray[a].x - particlesArray[b].x;
        const dy = particlesArray[a].y - particlesArray[b].y;
        const distance = Math.hypot(dx, dy);

        if (distance < maxDistance) {
          // Transparency gradient based on closeness
          const alpha = (1 - (distance / maxDistance)) * 0.15;
          ctx.strokeStyle = `rgba(0, 180, 255, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
          ctx.stroke();
        }
      }
    }
  }

  // Animation Loop
  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
    }
    
    connectParticles();
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  /* ==========================================================================
     STILL PARALLAX BACKGROUND ORBS
     ========================================================================== */
  const orbs = document.querySelectorAll('.bg-orb');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    // Move orbs slightly slower to create deep parallax layering
    orbs.forEach((orb, index) => {
      const speed = (index + 1) * 0.08;
      orb.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
    });
  });

  /* ==========================================================================
     3D CARD GLOW SPOTLIGHT EFFECT (Front face mouse track)
     ========================================================================== */
  const cardFronts = document.querySelectorAll('.card-3d-front');
  cardFronts.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  /* ==========================================================================
     STICKY HEADER SCROLL EVENT
     ========================================================================== */
  const header = document.querySelector('.navbar-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* ==========================================================================
     MOBILE NAVIGATION DRAWER
     ========================================================================== */
  const navToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when clicking link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ==========================================================================
     INTERSECTION OBSERVER FOR SCROLL REVEALS & NAV ACTIVE
     ========================================================================== */
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const sections = document.querySelectorAll('section');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Apply delay if specified
        const delay = entry.target.getAttribute('data-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);
        
        // Unobserve once animation triggers to optimize
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // Active section nav links updates on scroll
  const navObserverOptions = {
    threshold: 0.35,
    rootMargin: '-10% 0px -40% 0px'
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, navObserverOptions);

  sections.forEach(section => {
    navObserver.observe(section);
  });

  /* ==========================================================================
     CONTACT FORM HANDLING (Web3Forms API Live Integration)
     ========================================================================== */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const originalFormHTML = contactForm.innerHTML;

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');
      const submitBtn = contactForm.querySelector('.submit-btn');
      const accessKeyInput = contactForm.querySelector('input[name="access_key"]');

      if (!nameInput || !emailInput || !messageInput || !submitBtn) return;
      if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) return;

      // Check if the user hasn't replaced the placeholder API key yet
      if (accessKeyInput && accessKeyInput.value === 'YOUR_WEB3FORMS_ACCESS_KEY_HERE') {
        contactForm.classList.add('success-active');
        contactForm.innerHTML = `
          <div class="success-card-content text-center">
            <div class="success-icon-box" style="border-color: #ffb000; box-shadow: 0 0 25px rgba(255, 176, 0, 0.25);">
              <i data-lucide="alert-circle" class="success-check-icon" style="color: #ffb000;"></i>
            </div>
            <h3 class="success-title" style="color: #ffb000;">Form Setup Required</h3>
            <p class="success-message" style="margin-bottom: 1.5rem;">To make the contact form active, you need a free Web3Forms Access Key sent to your email.</p>
            <div style="display: flex; flex-direction: column; gap: 10px; align-items: center; width: 100%;">
              <a href="https://web3forms.com/#start" target="_blank" class="btn btn-primary btn-glow" style="width: 100%; max-width: 280px; justify-content: center; text-decoration: none;">
                <span>Get Free Key</span>
                <i data-lucide="external-link" class="btn-icon"></i>
              </a>
              <button type="button" class="btn btn-secondary reset-form-btn" style="width: 100%; max-width: 280px; justify-content: center;">
                <span>Back to Form</span>
                <i data-lucide="arrow-left" class="btn-icon"></i>
              </button>
            </div>
            <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 1.5rem; max-width: 290px; line-height: 1.4;">
              Paste the key in <code>index.html</code> inside the <code>access_key</code> input's value attribute.
            </p>
          </div>
        `;

        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
        }

        const resetBtn = contactForm.querySelector('.reset-form-btn');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            contactForm.classList.remove('success-active');
            contactForm.innerHTML = originalFormHTML;
            if (typeof lucide !== 'undefined') {
              lucide.createIcons();
            }
          });
        }
        return;
      }

      const submitBtnText = submitBtn.querySelector('span');
      const submitBtnIcon = submitBtn.querySelector('.btn-icon');

      // Add loading state to button
      submitBtn.disabled = true;
      if (submitBtnText) submitBtnText.textContent = 'Sending...';
      
      // Inject spinner inside button icon area
      if (submitBtnIcon) {
        const spinner = document.createElement('div');
        spinner.className = 'btn-spinner';
        submitBtnIcon.replaceWith(spinner);
      }

      // Gather Form Data
      const formData = new FormData(contactForm);
      const formDataObject = Object.fromEntries(formData);

      // Perform Fetch Post request to Web3Forms
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formDataObject)
      })
      .then(async (response) => {
        const json = await response.json();
        if (response.status === 200) {
          // Success
          contactForm.classList.add('success-active');
          contactForm.innerHTML = `
            <div class="success-card-content text-center">
              <div class="success-icon-box">
                <i data-lucide="check-circle" class="success-check-icon"></i>
              </div>
              <h3 class="success-title">Message Sent!</h3>
              <p class="success-message">Thanks for reaching out. Abhiram will get back to you as soon as possible.</p>
              <button type="button" class="btn btn-secondary reset-form-btn">
                <span>Send Another</span>
                <i data-lucide="rotate-ccw" class="btn-icon"></i>
              </button>
            </div>
          `;
        } else {
          // API-level error
          throw new Error(json.message || "Failed to submit form.");
        }
      })
      .catch((error) => {
        console.error(error);
        // Error state
        contactForm.classList.add('success-active');
        contactForm.innerHTML = `
          <div class="success-card-content text-center">
            <div class="success-icon-box" style="border-color: #ef4444; box-shadow: 0 0 25px rgba(239, 68, 68, 0.25);">
              <i data-lucide="x-circle" class="success-check-icon" style="color: #ef4444;"></i>
            </div>
            <h3 class="success-title" style="color: #ef4444;">Send Failed</h3>
            <p class="success-message" style="margin-bottom: 1.5rem;">We couldn't deliver your message. Let's send it directly via email client instead.</p>
            <div style="display: flex; flex-direction: column; gap: 10px; align-items: center; width: 100%;">
              <a href="mailto:abhiram.gangapuram@gmail.com?subject=Contact Form Fallback&body=Hi Abhiram,%0D%0A%0D%0A[Your message here]" class="btn btn-primary btn-glow" style="width: 100%; max-width: 280px; justify-content: center; text-decoration: none;">
                <span>Email Directly</span>
                <i data-lucide="mail" class="btn-icon"></i>
              </a>
              <button type="button" class="btn btn-secondary reset-form-btn" style="width: 100%; max-width: 280px; justify-content: center;">
                <span>Try Again</span>
                <i data-lucide="rotate-ccw" class="btn-icon"></i>
              </button>
            </div>
          </div>
        `;
      })
      .finally(() => {
        // Re-run Lucide on the newly injected elements
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
        }

        // Add event listener to reset button
        const resetBtn = contactForm.querySelector('.reset-form-btn');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            contactForm.classList.remove('success-active');
            contactForm.innerHTML = originalFormHTML;
            if (typeof lucide !== 'undefined') {
              lucide.createIcons();
            }
          });
        }
      });
    });
  }
});

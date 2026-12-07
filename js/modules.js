/**
 * Portfolio Application Modules
 * Organized functionality split into logical modules
 */

// ═══════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════════

/**
 * Safe DOM element selector with null checking
 */
const getElement = (selector) => {
  const element = document.getElementById(selector);
  if (!element) {
    console.warn(`Element with id "${selector}" not found`);
  }
  return element;
};

/**
 * Safe query selector for multiple elements
 */
const getElements = (selector) => {
  return document.querySelectorAll(selector);
};

/**
 * Linear interpolation helper
 */
const lerp = (current, target, factor) => {
  return current + (target - current) * factor;
};

// ═══════════════════════════════════════════════════════
// LOADER MODULE
// ═══════════════════════════════════════════════════════
const LoaderModule = {
  init() {
    window.addEventListener('load', () => {
      this.hideLoader();
    });
  },

  hideLoader() {
    setTimeout(() => {
      const loaderElement = getElement('loader');
      if (loaderElement) {
        loaderElement.classList.add('hidden');
        TypewriterModule.start();
        CounterModule.animateAll();
      }
    }, CONFIG.LOADER_DURATION);
  }
};

// ═══════════════════════════════════════════════════════
// CURSOR MODULE
// ═══════════════════════════════════════════════════════
const CursorModule = {
  cursorElement: null,
  cursorRing: null,
  mouseX: 0,
  mouseY: 0,
  ringX: 0,
  ringY: 0,

  init() {
    this.cursorElement = getElement('cursor');
    this.cursorRing = getElement('cursor-ring');

    if (!this.cursorElement || !this.cursorRing) return;

    document.addEventListener('mousemove', (event) => {
      this.onMouseMove(event);
    });

    this.animate();
  },

  onMouseMove(event) {
    this.mouseX = event.clientX;
    this.mouseY = event.clientY;
    this.cursorElement.style.left = this.mouseX + 'px';
    this.cursorElement.style.top = this.mouseY + 'px';
  },

  animate() {
    this.ringX = lerp(this.ringX, this.mouseX, CONFIG.CURSOR_LERP);
    this.ringY = lerp(this.ringY, this.mouseY, CONFIG.CURSOR_LERP);

    this.cursorRing.style.left = this.ringX + 'px';
    this.cursorRing.style.top = this.ringY + 'px';

    requestAnimationFrame(() => this.animate());
  }
};

// ═══════════════════════════════════════════════════════
// SCROLL PROGRESS & TOP BUTTON MODULE
// ═══════════════════════════════════════════════════════
const ScrollModule = {
  progressBar: null,
  scrollTopButton: null,

  init() {
    this.progressBar = getElement('scroll-progress');
    this.scrollTopButton = getElement('scroll-top');

    if (!this.progressBar || !this.scrollTopButton) return;

    window.addEventListener('scroll', () => this.onScroll());

    this.scrollTopButton.addEventListener('click', () => {
      this.scrollToTop();
    });
  },

  onScroll() {
    const scrollPercentage =
      (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    this.progressBar.style.width = scrollPercentage + '%';

    const isVisible = window.scrollY > CONFIG.SCROLL_TOP_THRESHOLD;
    this.scrollTopButton.classList.toggle('visible', isVisible);
  },

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
};

// ═══════════════════════════════════════════════════════
// TYPEWRITER MODULE
// ═══════════════════════════════════════════════════════
const TypewriterModule = {
  start() {
    const typewriterElement = getElement('type1');
    const terminalRest = getElement('term-rest');

    if (!typewriterElement) return;

    let currentIndex = 0;
    const textLength = CONFIG.TYPEWRITER_TEXT.length;

    const typewriterInterval = setInterval(() => {
      typewriterElement.textContent = CONFIG.TYPEWRITER_TEXT.slice(0, ++currentIndex);

      if (currentIndex === textLength) {
        clearInterval(typewriterInterval);
        setTimeout(() => {
          if (terminalRest) {
            terminalRest.style.display = 'block';
          }
        }, CONFIG.TERMINAL_REST_DELAY);
      }
    }, CONFIG.TYPEWRITER_SPEED);
  }
};

// ═══════════════════════════════════════════════════════
// PARTICLE CANVAS MODULE
// ═══════════════════════════════════════════════════════
const ParticleModule = {
  canvas: null,
  ctx: null,
  particles: [],

  init() {
    if (window.matchMedia('(max-width: 768px), (prefers-reduced-motion: reduce)').matches) return;
    this.canvas = getElement('particles-canvas');
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.resizeCanvas();

    window.addEventListener('resize', () => this.resizeCanvas());

    // Initialize particles
    for (let i = 0; i < CONFIG.PARTICLE_COUNT; i++) {
      this.particles.push(new Particle(this.canvas));
    }

    this.animate();
  },

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  },

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Update and draw particles
    this.particles.forEach((particle) => {
      particle.update();
      particle.draw(this.ctx);
    });

    // Draw connections between nearby particles
    this.drawConnections();

    requestAnimationFrame(() => this.animate());
  },

  drawConnections() {
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < CONFIG.PARTICLE_CONNECTION_DISTANCE) {
          this.ctx.save();
          this.ctx.globalAlpha = 0.03 * (1 - distance / CONFIG.PARTICLE_CONNECTION_DISTANCE);
          this.ctx.strokeStyle = CONFIG.COLORS.CONNECTION;
          this.ctx.lineWidth = 0.5;
          this.ctx.beginPath();
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.stroke();
          this.ctx.restore();
        }
      }
    }
  }
};

/**
 * Particle class for canvas animation
 */
class Particle {
  constructor(canvas) {
    this.canvas = canvas;
    this.reset();
  }

  reset() {
    this.x = Math.random() * this.canvas.width;
    this.y = Math.random() * this.canvas.height;
    this.size = Math.random() * 1.5 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.speedY = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.4 + 0.05;
    this.life = Math.random() * 200 + 100;
    this.maxLife = this.life;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life--;

    const isOutOfBounds =
      this.life <= 0 ||
      this.x < 0 ||
      this.x > this.canvas.width ||
      this.y < 0 ||
      this.y > this.canvas.height;

    if (isOutOfBounds) {
      this.reset();
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = this.opacity * (this.life / this.maxLife);
    ctx.fillStyle = CONFIG.COLORS.PRIMARY;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// ═══════════════════════════════════════════════════════
// INTERSECTION OBSERVER MODULE (REVEAL ON SCROLL)
// ═══════════════════════════════════════════════════════
const RevealModule = {
  init() {
    const revealElements = getElements('.reveal');
    if (revealElements.length === 0) return;

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: CONFIG.REVEAL_THRESHOLD });

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  }
};

// ═══════════════════════════════════════════════════════
// TECH BARS MODULE
// ═══════════════════════════════════════════════════════
const TechBarsModule = {
  init() {
    const stackCategories = getElements('.stack-cat');
    if (stackCategories.length === 0) return;

    const techBarsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          this.animateBars(entry.target);
        }
      });
    }, { threshold: CONFIG.TECH_BARS_THRESHOLD });

    stackCategories.forEach((category) => {
      techBarsObserver.observe(category);
    });
  },

  animateBars(container) {
    container.querySelectorAll('.tech-bar-fill').forEach((bar) => {
      const width = bar.dataset.width || '0';
      bar.style.width = width + '%';
    });
  }
};

// ═══════════════════════════════════════════════════════
// COUNTER ANIMATION MODULE
// ═══════════════════════════════════════════════════════
const PortfolioMetricsModule = {
  init() {
    const projectCount = getElements('[data-project-card]').length;
    const technologyCount = getElements('[data-tech-item]').length;

    this.setCount('projects', projectCount);
    this.setCount('technologies', technologyCount);

    const yearElement = getElement('current-year');
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }
  },

  setCount(source, value) {
    getElements(`[data-count-source="${source}"]`).forEach((element) => {
      element.setAttribute('data-count', value);
      element.textContent = value;
    });
  }
};

const CounterModule = {
  animateAll() {
    const counterElements = getElements('[data-count]');

    counterElements.forEach((element) => {
      this.animateCounter(element);
    });
  },

  animateCounter(element) {
    const targetValue = parseInt(element.dataset.count, 10);
    const suffix = element.dataset.suffix || '';
    let currentValue = 0;
    const increment = targetValue / CONFIG.COUNTER_DURATION;

    const counterInterval = setInterval(() => {
      currentValue = Math.min(currentValue + increment, targetValue);
      element.textContent = Math.floor(currentValue) + suffix;

      if (currentValue >= targetValue) {
        clearInterval(counterInterval);
      }
    }, CONFIG.COUNTER_UPDATE_INTERVAL);
  }
};

// ═══════════════════════════════════════════════════════
// MOBILE NAVIGATION MODULE
// ═══════════════════════════════════════════════════════
const MobileNavModule = {
  menuButton: null,
  mobileNav: null,

  init() {
    this.menuButton = getElement('menuBtn');
    this.mobileNav = getElement('mobile-nav');

    if (!this.menuButton || !this.mobileNav) return;

    this.menuButton.addEventListener('click', () => {
      this.toggleMenu();
    });

    const navLinks = getElements('.mobile-link');
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        this.closeMenu();
      });
    });
  },

  toggleMenu() {
    const isOpen = this.mobileNav.classList.toggle('open');
    this.menuButton.setAttribute('aria-expanded', isOpen);
    this.mobileNav.setAttribute('aria-hidden', !isOpen);
  },

  closeMenu() {
    this.mobileNav.classList.remove('open');
    this.menuButton.setAttribute('aria-expanded', 'false');
    this.mobileNav.setAttribute('aria-hidden', 'true');
  }
};

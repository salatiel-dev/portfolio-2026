import { CONFIG } from '../config.js';
import { getElements } from '../utils/dom.js';

export function initTechBars() {
  const stackCategories = getElements('.stack-cat');
  if (stackCategories.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateBars(entry.target);
      }
    });
  }, { threshold: CONFIG.TECH_BARS_THRESHOLD });

  stackCategories.forEach((category) => observer.observe(category));
}

function animateBars(container) {
  container.querySelectorAll('.tech-bar-fill').forEach((bar) => {
    bar.style.width = (bar.dataset.width || '0') + '%';
  });
}

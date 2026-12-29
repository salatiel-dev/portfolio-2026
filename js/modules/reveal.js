import { CONFIG } from '../config.js';
import { getElements } from '../utils/dom.js';

export function initReveal() {
  const revealElements = getElements('.reveal');
  if (revealElements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: CONFIG.REVEAL_THRESHOLD });

  revealElements.forEach((element) => observer.observe(element));
}

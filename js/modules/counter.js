import { CONFIG } from '../config.js';
import { getElements } from '../utils/dom.js';

export function animateCounters() {
  const hasReducedMotion = window.matchMedia(CONFIG.REDUCED_MOTION_QUERY).matches;
  getElements('[data-count]').forEach(hasReducedMotion ? showFinalValue : animateCounter);
}

function showFinalValue(element) {
  element.textContent = element.dataset.count;
}

function animateCounter(element) {
  const targetValue = parseInt(element.dataset.count, 10);
  const increment = targetValue / CONFIG.COUNTER_DURATION;
  let currentValue = 0;

  const interval = setInterval(() => {
    currentValue = Math.min(currentValue + increment, targetValue);
    element.textContent = Math.floor(currentValue);

    if (currentValue >= targetValue) {
      clearInterval(interval);
    }
  }, CONFIG.COUNTER_UPDATE_INTERVAL);
}

import { CONFIG } from '../config.js';
import { getElements } from '../utils/dom.js';

export function animateCounters() {
  getElements('[data-count]').forEach(animateCounter);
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

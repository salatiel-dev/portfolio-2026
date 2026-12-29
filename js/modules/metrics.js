import { getElementById, getElements } from '../utils/dom.js';

export function initMetrics() {
  setCount('projects', getElements('[data-project-card]').length);
  setCount('technologies', getElements('[data-tech-item]').length);
  showCurrentYear();
}

function setCount(source, value) {
  getElements(`[data-count-source="${source}"]`).forEach((element) => {
    element.setAttribute('data-count', value);
    element.textContent = value;
  });
}

function showCurrentYear() {
  const yearElement = getElementById('current-year');
  if (!yearElement) return;

  yearElement.textContent = new Date().getFullYear();
}

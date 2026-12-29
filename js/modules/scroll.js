import { CONFIG } from '../config.js';
import { getElementById } from '../utils/dom.js';

export function initScroll() {
  const progressBar = getElementById('scroll-progress');
  const scrollTopButton = getElementById('scroll-top');
  if (!progressBar || !scrollTopButton) return;

  window.addEventListener('scroll', () => {
    const scrollableHeight = document.body.scrollHeight - window.innerHeight;
    progressBar.style.width = (window.scrollY / scrollableHeight) * 100 + '%';

    const isVisible = window.scrollY > CONFIG.SCROLL_TOP_THRESHOLD;
    scrollTopButton.classList.toggle('visible', isVisible);
  });

  scrollTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

import { CONFIG } from '../config.js';
import { getElementById } from '../utils/dom.js';

export function initLoader(onHidden) {
  window.addEventListener('load', () => {
    setTimeout(() => hideLoader(onHidden), CONFIG.LOADER_DURATION);
  });
}

function hideLoader(onHidden) {
  const loader = getElementById('loader');
  if (!loader) return;

  loader.classList.add('hidden');
  onHidden();
}

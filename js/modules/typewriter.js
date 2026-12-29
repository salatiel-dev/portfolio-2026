import { CONFIG } from '../config.js';
import { getElementById } from '../utils/dom.js';

export function startTypewriter() {
  const typewriter = getElementById('type1');
  const terminalRest = getElementById('term-rest');
  if (!typewriter) return;

  if (window.matchMedia(CONFIG.REDUCED_MOTION_QUERY).matches) {
    typewriter.textContent = CONFIG.TYPEWRITER_TEXT;
    showTerminalRest(terminalRest);
    return;
  }

  let currentIndex = 0;

  const interval = setInterval(() => {
    typewriter.textContent = CONFIG.TYPEWRITER_TEXT.slice(0, ++currentIndex);
    if (currentIndex !== CONFIG.TYPEWRITER_TEXT.length) return;

    clearInterval(interval);
    setTimeout(() => showTerminalRest(terminalRest), CONFIG.TERMINAL_REST_DELAY);
  }, CONFIG.TYPEWRITER_SPEED);
}

function showTerminalRest(terminalRest) {
  if (!terminalRest) return;

  terminalRest.style.display = 'block';
}

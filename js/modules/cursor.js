import { CONFIG } from '../config.js';
import { getElementById } from '../utils/dom.js';
import { lerp } from '../utils/math.js';

export function initCursor() {
  const hasFinePointer = window.matchMedia(CONFIG.FINE_POINTER_QUERY).matches;
  const hasReducedMotion = window.matchMedia(CONFIG.REDUCED_MOTION_QUERY).matches;
  if (!hasFinePointer || hasReducedMotion) return;

  const cursor = getElementById('cursor');
  const ring = getElementById('cursor-ring');
  if (!cursor || !ring) return;

  const mouse = { x: 0, y: 0 };
  const ringPosition = { x: 0, y: 0 };

  document.addEventListener('mousemove', (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    cursor.style.left = mouse.x + 'px';
    cursor.style.top = mouse.y + 'px';
  });

  const animateRing = () => {
    ringPosition.x = lerp(ringPosition.x, mouse.x, CONFIG.CURSOR_LERP);
    ringPosition.y = lerp(ringPosition.y, mouse.y, CONFIG.CURSOR_LERP);
    ring.style.left = ringPosition.x + 'px';
    ring.style.top = ringPosition.y + 'px';
    requestAnimationFrame(animateRing);
  };

  animateRing();
}

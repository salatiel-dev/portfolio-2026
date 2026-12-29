import { animateCounters } from './modules/counter.js';
import { initCursor } from './modules/cursor.js';
import { initLoader } from './modules/loader.js';
import { initMetrics } from './modules/metrics.js';
import { initMobileNav } from './modules/mobile-nav.js';
import { initParticles } from './modules/particles.js';
import { initReveal } from './modules/reveal.js';
import { initScroll } from './modules/scroll.js';
import { initTechBars } from './modules/tech-bars.js';
import { startTypewriter } from './modules/typewriter.js';

// Metrics runs first: the counters read the totals it writes
initMetrics();
initLoader(() => {
  startTypewriter();
  animateCounters();
});
initCursor();
initScroll();
initParticles();
initReveal();
initTechBars();
initMobileNav();

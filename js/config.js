/**
 * Portfolio Configuration
 * Central place for all constants and configuration values
 */

export const CONFIG = {
  // Timing
  LOADER_DURATION: 2200,
  TYPEWRITER_SPEED: 80,
  REVEAL_THRESHOLD: 0.12,
  TECH_BARS_THRESHOLD: 0.3,
  SCROLL_TOP_THRESHOLD: 400,
  CURSOR_LERP: 0.12,
  PARTICLE_COUNT: 80,
  PARTICLE_CONNECTION_DISTANCE: 100,
  COUNTER_DURATION: 40,
  COUNTER_UPDATE_INTERVAL: 30,

  // Each particle draws a random value between MIN and MIN + RANGE
  PARTICLE_SIZE_MIN: 0.3,
  PARTICLE_SIZE_RANGE: 1.5,
  PARTICLE_SPEED_RANGE: 0.3,
  PARTICLE_OPACITY_MIN: 0.05,
  PARTICLE_OPACITY_RANGE: 0.4,
  PARTICLE_LIFE_MIN: 100,
  PARTICLE_LIFE_RANGE: 200,

  // Colors
  COLORS: {
    PRIMARY: '#28a745',
    CONNECTION: '#28a745'
  },

  // Media queries
  REDUCED_MOTION_QUERY: '(prefers-reduced-motion: reduce)',
  FINE_POINTER_QUERY: '(hover: hover) and (pointer: fine)',

  // Messages
  TYPEWRITER_TEXT: 'whoami',
  TERMINAL_REST_DELAY: 300
};

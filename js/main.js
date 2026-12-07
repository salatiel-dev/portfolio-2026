/**
 * Portfolio Application Bootstrap
 * Initializes all modules when the DOM is ready
 */

const App = {
  /**
   * Initialize all application modules
   */
  init() {
    PortfolioMetricsModule.init();
    LoaderModule.init();
    CursorModule.init();
    ScrollModule.init();
    ParticleModule.init();
    RevealModule.init();
    TechBarsModule.init();
    MobileNavModule.init();
  }
};

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    App.init();
  });
} else {
  App.init();
}

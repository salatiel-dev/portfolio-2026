import { getElementById, getElements } from '../utils/dom.js';

export function initMobileNav() {
  const menuButton = getElementById('menuBtn');
  const mobileNav = getElementById('mobile-nav');
  if (!menuButton || !mobileNav) return;

  const setMenuState = (isOpen) => {
    mobileNav.classList.toggle('open', isOpen);
    menuButton.setAttribute('aria-expanded', isOpen);
    mobileNav.setAttribute('aria-hidden', !isOpen);
  };

  menuButton.addEventListener('click', () => {
    setMenuState(!mobileNav.classList.contains('open'));
  });

  getElements('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });
}

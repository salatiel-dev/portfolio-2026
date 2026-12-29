export const getElementById = (id) => {
  const element = document.getElementById(id);
  if (!element) {
    console.warn(`Element with id "${id}" not found`);
  }
  return element;
};

export const getElements = (selector) => document.querySelectorAll(selector);

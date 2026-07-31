/**
 * Smoothly scroll to a section by its ID
 * @param {string} id - The element ID to scroll to
 * @param {number} offset - Offset from top (default: 80 for navbar height)
 */
export const scrollToSection = (id, offset = 80) => {
  const element = document.getElementById(id);
  if (element) {
    const top = element.offsetTop - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
};

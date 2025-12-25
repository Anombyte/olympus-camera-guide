/**
 * Accordion Component
 * Accessible expand/collapse functionality
 */

(function() {
  'use strict';

  /**
   * Initialize all accordions on the page
   */
  function initAccordions() {
    const triggers = document.querySelectorAll('.accordion-trigger');

    triggers.forEach(trigger => {
      // Set initial state
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const contentId = trigger.getAttribute('aria-controls');
      const content = document.getElementById(contentId);

      if (content) {
        content.hidden = !expanded;
      }

      // Add click handler
      trigger.addEventListener('click', () => {
        toggleAccordion(trigger);
      });

      // Add keyboard handler
      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleAccordion(trigger);
        }
      });
    });
  }

  /**
   * Toggle accordion open/closed
   */
  function toggleAccordion(trigger) {
    const expanded = trigger.getAttribute('aria-expanded') === 'true';
    const contentId = trigger.getAttribute('aria-controls');
    const content = document.getElementById(contentId);

    trigger.setAttribute('aria-expanded', !expanded);

    if (content) {
      content.hidden = expanded;
    }
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAccordions);
  } else {
    initAccordions();
  }
})();

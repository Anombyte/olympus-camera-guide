/**
 * Theme Switcher for Olympus Camera Guide
 * Supports: light, dark, christmas themes
 * Persists preference in localStorage
 */

(function() {
  'use strict';

  const STORAGE_KEY = 'olympus-guide-theme';
  const THEMES = ['christmas', 'light', 'dark'];
  const THEME_ICONS = {
    christmas: '🎄',
    light: '☀️',
    dark: '🌙'
  };
  const THEME_LABELS = {
    christmas: 'Christmas theme (festive)',
    light: 'Light theme',
    dark: 'Dark theme'
  };

  /**
   * Get current theme from HTML attribute
   */
  function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') || 'christmas';
  }

  /**
   * Set theme on document and persist to localStorage
   */
  function setTheme(theme) {
    if (!THEMES.includes(theme)) {
      theme = 'christmas';
    }
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
    updateToggleButton(theme);
  }

  /**
   * Update toggle button UI to reflect current theme
   */
  function updateToggleButton(theme) {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;

    const iconSpan = btn.querySelector('.icon');
    const labelSpan = btn.querySelector('.label');

    if (iconSpan) {
      iconSpan.textContent = THEME_ICONS[theme];
    }
    if (labelSpan) {
      labelSpan.textContent = THEME_LABELS[theme];
    }

    // Calculate next theme for aria-label
    const currentIndex = THEMES.indexOf(theme);
    const nextIndex = (currentIndex + 1) % THEMES.length;
    const nextTheme = THEMES[nextIndex];
    btn.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
  }

  /**
   * Cycle to next theme
   */
  function cycleTheme() {
    const current = getCurrentTheme();
    const currentIndex = THEMES.indexOf(current);
    const nextIndex = (currentIndex + 1) % THEMES.length;
    setTheme(THEMES[nextIndex]);
  }

  /**
   * Initialize theme on page load
   */
  function init() {
    // Theme is already set by inline script, just update button
    const theme = getCurrentTheme();
    updateToggleButton(theme);

    // Attach click handler to toggle button
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', cycleTheme);
    }
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/**
 * Quiz Component
 * Simple multiple-choice quizzes with instant feedback
 */

(function() {
  'use strict';

  /**
   * Initialize all quizzes on the page
   */
  function initQuizzes() {
    const quizzes = document.querySelectorAll('.quiz');

    quizzes.forEach(quiz => {
      const options = quiz.querySelectorAll('.quiz-option');
      const feedback = quiz.querySelector('.quiz-feedback');
      const correctAnswer = quiz.dataset.correct;

      options.forEach(option => {
        const input = option.querySelector('input');
        const value = input.value;

        option.addEventListener('click', () => {
          // Clear previous selections
          options.forEach(opt => {
            opt.classList.remove('correct', 'incorrect', 'selected');
            opt.querySelector('input').checked = false;
          });

          // Mark this option
          input.checked = true;
          option.classList.add('selected');

          // Check answer
          if (value === correctAnswer) {
            option.classList.add('correct');
            showFeedback(feedback, true, quiz.dataset.correctMessage || 'Correct! Well done.');
          } else {
            option.classList.add('incorrect');
            showFeedback(feedback, false, quiz.dataset.incorrectMessage || 'Not quite. Try again!');
          }
        });
      });
    });
  }

  /**
   * Show feedback message
   */
  function showFeedback(element, isCorrect, message) {
    if (!element) return;

    element.textContent = message;
    element.className = 'quiz-feedback ' + (isCorrect ? 'correct' : 'incorrect');
    element.hidden = false;

    // Announce to screen readers
    element.setAttribute('role', 'status');
    element.setAttribute('aria-live', 'polite');
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initQuizzes);
  } else {
    initQuizzes();
  }
})();

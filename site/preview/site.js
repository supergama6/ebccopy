(() => {
  'use strict';

  window.EBCPreview = {
    // The original quote panels still attach handlers to this object.
    // Symbols are supplied by the local snapshot and no quotes are streamed.
    marketSocket: () => ({ readyState: 3, send() {}, close() {} }),
  };

  function showMessage(target, text) {
    const existing = target?.parentElement?.querySelector(':scope > .preview-form-message');
    const message = existing ?? document.createElement('p');
    message.className = 'preview-form-message';
    message.setAttribute('role', 'status');
    message.textContent = text;
    if (!existing) target?.insertAdjacentElement('afterend', message);
  }

  const disabledActions = '#form-submit, button[type="submit"], input[type="submit"], [data-preview-form-action]';
  document.addEventListener('submit', event => {
    event.preventDefault();
    event.stopImmediatePropagation();
    showMessage(event.target.querySelector(disabledActions) ?? event.target, 'This is a local preview. Use the official EBC website to submit this form.');
  }, true);
  document.addEventListener('click', event => {
    const button = event.target.closest(disabledActions);
    if (!button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    showMessage(button, 'This is a local preview. Use the official EBC website to submit this form.');
  }, true);

  document.addEventListener('DOMContentLoaded', () => {
    for (const input of document.querySelectorAll('input[type="password"], input[type="email"], input[type="tel"], .formPopup input, input[name*="captcha"]')) {
      input.readOnly = true;
      input.autocomplete = 'off';
    }
    const hero = document.querySelector('.section1');
    if (hero) {
      // Set an actual poster for every background video, including later slides.
      const mobileHero = matchMedia('(max-width: 996px)');
      function loadPosters() {
        const property = mobileHero.matches ? '--bg-mobile' : '--bg-pc';
        for (const media of hero.querySelectorAll('video.s1Bg')) {
          const value = media.style.getPropertyValue(property).trim();
          const poster = value.match(/^url\(["']?(.*?)["']?\)$/)?.[1];
          if (poster) media.poster = poster;
        }
      }
      loadPosters();
      mobileHero.addEventListener('change', loadPosters);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        hero.querySelector('.bottomNavigator')?.classList.add('videoLoaded');
      }
    }
    const interview = document.querySelector('#section6Video');
    if (interview) {
      interview.removeAttribute('controls');
      const modal = interview.closest('.section6-video-modal');
      if (modal) document.body.append(modal);
      const watch = document.createElement('a');
      watch.className = 'preview-interview';
      watch.href = 'https://www.ebc.com/DiNapoli/';
      watch.target = '_blank';
      watch.rel = 'noopener noreferrer';
      watch.textContent = 'Watch on the EBC website';
      interview.insertAdjacentElement('afterend', watch);
    }
  });
})();


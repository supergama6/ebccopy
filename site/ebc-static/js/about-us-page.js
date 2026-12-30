/* 首屏视频：保留首屏加载，离屏或切到后台时暂停解码。 */
;(() => {
  const video = document.querySelector('.about-us-hero__video');
  if (!video) return;

  const mobileViewport = window.matchMedia('(max-width: 996px)');
  let inViewport = true;
  video.autoplay = false;

  function syncPlayback() {
    if (!inViewport || document.hidden) {
      video.pause();
      return;
    }
    const playback = video.play();
    if (playback) playback.catch(() => {});
  }

  function updateVideoSource() {
    const source = mobileViewport.matches
      ? video.dataset.mobileSrc
      : video.dataset.desktopSrc;
    if (video.getAttribute('src') !== source) {
      video.muted = true;
      video.setAttribute('src', source);
      video.load();
    }
    syncPlayback();
  }

  if (typeof IntersectionObserver !== 'undefined') {
    const observer = new IntersectionObserver(entries => {
      inViewport = entries[0].isIntersecting;
      syncPlayback();
    });
    observer.observe(video);
  }
  document.addEventListener('visibilitychange', syncPlayback);
  mobileViewport.addEventListener('change', updateVideoSource);
  updateVideoSource();
})();

/* 发展历程 */
;(() => {
  const history = document.querySelector('.about-us-history');
  if (!history) return;

  const tabs = Array.from(history.querySelectorAll('[role="tab"]'));
  const panels = Array.from(history.querySelectorAll('[role="tabpanel"]'));
  const years = history.querySelector('.about-us-history__years');
  const previous = history.querySelector('[data-history-previous]');
  const next = history.querySelector('[data-history-next]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobileViewport = window.matchMedia('(max-width: 996px)');
  let activeIndex = tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true');
  let timer, inViewport = false, pointerInside = false, hasFocus = false, dragging = false;

  function scheduleNext() {
    window.clearTimeout(timer);
    if (!inViewport || document.hidden || reducedMotion.matches || mobileViewport.matches || pointerInside || hasFocus || dragging || tabs.length < 2) return;
    timer = window.setTimeout(() => selectYear((activeIndex + 1) % tabs.length), 6000);
  }

  function selectYear(index, focus = false, scroll = true) {
    activeIndex = Math.max(0, Math.min(tabs.length - 1, index));
    tabs.forEach((tab, tabIndex) => {
      const selected = tabIndex === activeIndex;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[tabIndex].hidden = !selected;
    });
    previous.disabled = activeIndex === 0;
    next.disabled = activeIndex === tabs.length - 1;

    const selected = tabs[activeIndex];
    if (focus) selected.focus({ preventScroll: true });
    if (scroll) {
      const tabBounds = selected.getBoundingClientRect();
      const yearBounds = years.getBoundingClientRect();
      years.scrollTo({
        left: years.scrollLeft + tabBounds.left - yearBounds.left - (years.clientWidth - tabBounds.width) / 2,
        behavior: reducedMotion.matches ? 'auto' : 'smooth',
      });
    }
    scheduleNext();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectYear(index));
    tab.addEventListener('keydown', event => {
      let target;
      if (event.key === 'ArrowRight') target = activeIndex + 1;
      if (event.key === 'ArrowLeft') target = activeIndex - 1;
      if (event.key === 'Home') target = 0;
      if (event.key === 'End') target = tabs.length - 1;
      if (target === undefined) return;
      event.preventDefault();
      selectYear(target, true);
    });
  });

  previous.addEventListener('click', () => selectYear(activeIndex - 1));
  next.addEventListener('click', () => selectYear(activeIndex + 1));

  if (typeof IntersectionObserver !== 'undefined') {
    const observer = new IntersectionObserver(entries => {
      inViewport = entries[0].isIntersecting;
      scheduleNext();
    });
    observer.observe(history);
  } else inViewport = true;
  history.addEventListener('mouseenter', () => { pointerInside = true; scheduleNext(); });
  history.addEventListener('mouseleave', () => { pointerInside = false; scheduleNext(); });
  history.addEventListener('focusin', () => { hasFocus = true; scheduleNext(); });
  history.addEventListener('focusout', event => { hasFocus = history.contains(event.relatedTarget); scheduleNext(); });
  history.addEventListener('pointerdown', () => { dragging = true; scheduleNext(); }, { passive: true });
  window.addEventListener('pointerup', () => { if (!dragging) return; dragging = false; scheduleNext(); }, { passive: true });
  window.addEventListener('pointercancel', () => { if (!dragging) return; dragging = false; scheduleNext(); }, { passive: true });
  document.addEventListener('visibilitychange', scheduleNext);
  reducedMotion.addEventListener('change', scheduleNext);
  mobileViewport.addEventListener('change', scheduleNext);

  selectYear(activeIndex < 0 ? 0 : activeIndex, false, false);
  if (history.closest('[data-about-us-locale="ar"]')) {
    requestAnimationFrame(() => {
      const selected = tabs[activeIndex];
      years.scrollLeft = selected.offsetLeft - (years.clientWidth - selected.offsetWidth) / 2;
    });
  }
})();

/* 专业服务选项卡与银行弹框 */
;(() => {
  const section = document.querySelector('.about-us-professional');
  if (!section) return;

  const tabs = Array.from(section.querySelectorAll('[role="tab"]'));
  const panels = Array.from(section.querySelectorAll('[role="tabpanel"]'));
  const track = section.querySelector('.about-us-professional__tabs-track');
  const scroller = section.querySelector('.about-us-professional__tabs');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeIndex = 0;

  function updateUnderline() {
    const label = tabs[activeIndex].querySelector('.about-us-professional__tab-label');
    const labelBounds = label.getBoundingClientRect();
    const trackBounds = track.getBoundingClientRect();
    track.style.setProperty('--underline-left', `${labelBounds.left - trackBounds.left}px`);
    track.style.setProperty('--underline-width', `${labelBounds.width}px`);
  }

  function selectTab(index, focus = false) {
    activeIndex = Math.max(0, Math.min(tabs.length - 1, index));
    tabs.forEach((tab, tabIndex) => {
      const selected = tabIndex === activeIndex;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[tabIndex].hidden = !selected;
    });
    updateUnderline();
    const selected = tabs[activeIndex];
    if (focus) selected.focus({ preventScroll: true });
    const bounds = selected.getBoundingClientRect();
    const scrollBounds = scroller.getBoundingClientRect();
    scroller.scrollTo({
      left: scroller.scrollLeft + bounds.left - scrollBounds.left - (scroller.clientWidth - bounds.width) / 2,
      behavior: reducedMotion.matches ? 'auto' : 'smooth',
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(index));
    tab.addEventListener('keydown', event => {
      let target;
      if (event.key === 'ArrowLeft') target = activeIndex - 1;
      if (event.key === 'ArrowRight') target = activeIndex + 1;
      if (event.key === 'Home') target = 0;
      if (event.key === 'End') target = tabs.length - 1;
      if (target === undefined) return;
      event.preventDefault();
      selectTab(target, true);
    });
  });

  updateUnderline();
  if (document.fonts) document.fonts.ready.then(updateUnderline);
  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(updateUnderline);
    observer.observe(track);
    tabs.forEach(tab => observer.observe(tab.querySelector('.about-us-professional__tab-label')));
  } else {
    window.addEventListener('resize', updateUnderline);
  }

  const dialog = section.querySelector('#fca-bank-dialog');
  const opener = section.querySelector('[data-open-fca-dialog]');
  const closer = dialog.querySelector('[data-close-fca-dialog]');
  let previousOverflow = '';

  opener.addEventListener('click', () => {
    if (dialog.open) return;
    previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    closer.focus({ preventScroll: true });
  });
  closer.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    opener.focus({ preventScroll: true });
  });
})();

/* 发展历程与专业服务的内容区滑动切换 */
;(() => {
  document.querySelectorAll('.about-us-history, .about-us-professional').forEach(section => {
    const tabs = Array.from(section.querySelectorAll('[role="tab"]'));
    const panels = Array.from(section.querySelectorAll('[role="tabpanel"]'));
    const interactive = 'a, button, input, select, textarea, label, dialog, [contenteditable], [role="button"]';
    let gesture = null;

    function resetGesture() {
      const previous = gesture;
      gesture = null;
      if (!previous) return;
      previous.panel.classList.remove('is-swiping');
      if (previous.panel.hasPointerCapture(previous.id)) {
        previous.panel.releasePointerCapture(previous.id);
      }
    }

    section.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) {
        resetGesture();
        return;
      }
      const panel = event.target.closest('[role="tabpanel"]');
      if (!panels.includes(panel) || panel.hidden || event.target.closest(interactive)) return;
      resetGesture();
      gesture = { x: event.clientX, y: event.clientY, id: event.pointerId, panel };
      panel.setPointerCapture(event.pointerId);
    });

    section.addEventListener('pointermove', event => {
      if (!gesture || event.pointerId !== gesture.id) return;
      const deltaX = Math.abs(event.clientX - gesture.x);
      const deltaY = Math.abs(event.clientY - gesture.y);
      if (deltaY > 8 && deltaY > deltaX * 1.5) {
        resetGesture();
      } else if (deltaX > 8 && deltaX > deltaY * 1.5) {
        gesture.panel.classList.add('is-swiping');
      }
    });

    section.addEventListener('pointerup', event => {
      if (!gesture || event.pointerId !== gesture.id) return;
      const deltaX = event.clientX - gesture.x;
      const deltaY = event.clientY - gesture.y;
      resetGesture();
      if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.5) return;
      const activeIndex = tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true');
      const target = activeIndex + (deltaX < 0 ? 1 : -1);
      if (activeIndex >= 0 && target >= 0 && target < tabs.length) tabs[target].click();
    });

    section.addEventListener('pointercancel', resetGesture);
    section.addEventListener('lostpointercapture', resetGesture);
    section.addEventListener('dragstart', event => {
      if (gesture) event.preventDefault();
    });
  });
})();

/* 全球同行者轮播：靠近屏幕时再加载资源，仅在可见时自动播放。 */
;(() => {
  const carousel = document.querySelector('.about-us-partners__carousel');
  if (!carousel) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let swiper = null;
  let loading = null;
  let inViewport = false;
  let pointerInside = false;
  let hasFocus = false;

  function syncAutoplay() {
    if (!swiper) return;
    const shouldPlay = inViewport && !document.hidden && !reducedMotion.matches
      && !pointerInside && !hasFocus;
    swiper.params.autoplay.enabled = shouldPlay;
    if (shouldPlay && !swiper.autoplay.running) swiper.autoplay.start();
    else if (!shouldPlay && swiper.autoplay.running) swiper.autoplay.stop();
  }

  function updateActivePartner(instance) {
    const activeSlide = instance.slides[instance.activeIndex];
    if (activeSlide) carousel.dataset.partner = activeSlide.dataset.partner;
    Array.from(instance.slides).forEach((slide, index) => {
      const active = index === instance.activeIndex;
      slide.setAttribute('aria-hidden', String(!active));
      slide.inert = !active;
      const link = slide.querySelector('a');
      if (link) link.tabIndex = active ? 0 : -1;
    });
  }

  function loadSwiper() {
    if (typeof window.Swiper === 'function') return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = '/ebc-static/js/swiper-bundle.min.js';
      script.async = true;
      script.onload = () => {
        if (typeof window.Swiper === 'function') resolve();
        else reject(new Error('Swiper did not initialize'));
      };
      script.onerror = () => {
        script.remove();
        reject(new Error('Unable to load Swiper'));
      };
      document.head.appendChild(script);
    });
  }

  function prepareCarousel() {
    if (swiper || loading) return;
    carousel.querySelectorAll('source[data-srcset]').forEach(source => {
      source.srcset = source.dataset.srcset;
      source.removeAttribute('data-srcset');
    });
    carousel.querySelectorAll('img[data-src]').forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
    loading = loadSwiper().then(() => {
      swiper = new window.Swiper(carousel, {
        slidesPerView: 1,
        spaceBetween: 0,
        speed: reducedMotion.matches ? 0 : 600,
        loop: true,
        grabCursor: true,
        autoplay: {
          enabled: false,
          delay: 6500,
          disableOnInteraction: false,
        },
        breakpoints: {
          997: { spaceBetween: '2%' },
        },
        pagination: {
          el: carousel.querySelector('.about-us-partners__pagination'),
          clickable: true,
          bulletClass: 'about-us-partners__bullet',
          bulletActiveClass: 'is-active',
          renderBullet(index, className) {
            return '<button class="' + className + '" type="button" aria-label="' + (index + 1) + '"></button>';
          },
        },
        keyboard: {
          enabled: true,
          onlyInViewport: true,
        },
        a11y: {
          enabled: true,
          slideRole: 'group',
          itemRoleDescriptionMessage: 'slide',
          slideLabelMessage: '{{index}} / {{slidesLength}}',
          paginationBulletMessage: '{{index}}',
        },
        on: {
          init: updateActivePartner,
          slideChange: updateActivePartner,
          loopFix: updateActivePartner,
        },
      });
      syncAutoplay();
    }).catch(error => {
      loading = null;
      console.warn('Partner carousel:', error.message);
    });
  }

  if (typeof IntersectionObserver !== 'undefined') {
    const preloadObserver = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      prepareCarousel();
      preloadObserver.disconnect();
    }, { rootMargin: '800px 0px' });
    preloadObserver.observe(carousel);
    const visibilityObserver = new IntersectionObserver(entries => {
      inViewport = entries[0].isIntersecting;
      if (inViewport) prepareCarousel();
      syncAutoplay();
    });
    visibilityObserver.observe(carousel);
  } else {
    inViewport = true;
    prepareCarousel();
  }

  carousel.addEventListener('pointerdown', prepareCarousel, { passive: true });
  carousel.addEventListener('mouseenter', () => {
    pointerInside = true;
    syncAutoplay();
  });
  carousel.addEventListener('mouseleave', () => {
    pointerInside = false;
    syncAutoplay();
  });
  carousel.addEventListener('focusin', () => {
    hasFocus = true;
    syncAutoplay();
  });
  carousel.addEventListener('focusout', event => {
    hasFocus = carousel.contains(event.relatedTarget);
    syncAutoplay();
  });
  document.addEventListener('visibilitychange', syncAutoplay);
  reducedMotion.addEventListener('change', () => {
    if (swiper) swiper.params.speed = reducedMotion.matches ? 0 : 600;
    syncAutoplay();
  });
})();

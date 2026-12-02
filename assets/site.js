(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  }));

  const lightbox = document.querySelector('.lightbox');
  const expanded = lightbox?.querySelector('img');
  document.querySelectorAll('[data-lightbox-src]').forEach(button => button.addEventListener('click', () => {
    if (!lightbox || !expanded) return;
    expanded.src = button.dataset.lightboxSrc;
    expanded.alt = button.querySelector('img')?.alt || 'Event photograph';
    lightbox.showModal();
  }));
  lightbox?.querySelector('.lightbox-close')?.addEventListener('click', () => lightbox.close());
  lightbox?.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });

  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(item => item.classList.toggle('active', item === button));
    const filter = button.dataset.filter;
    document.querySelectorAll('.photo-card').forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  }));

  document.querySelectorAll('.video-card video').forEach(video => {
    video.addEventListener('play', () => document.querySelectorAll('.video-card video').forEach(other => {
      if (other !== video) other.pause();
    }));
    video.addEventListener('error', () => {
      const status = video.closest('.video-card')?.querySelector('.video-status');
      if (status) status.textContent = 'This video could not be loaded. Please refresh and try again.';
    });
    video.addEventListener('loadedmetadata', () => {
      const status = video.closest('.video-card')?.querySelector('.video-status');
      if (status) status.textContent = '';
    });
  });

  document.querySelector('#enquiry-form')?.addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      'Hello Shagun Event, I would like to enquire about an event.',
      `Name: ${data.get('name')}`,
      `Mobile: ${data.get('phone')}`,
      `Email: ${data.get('email') || 'Not provided'}`,
      `Event type: ${data.get('event')}`,
      `Details: ${data.get('message') || 'Not provided'}`
    ].join('\n');
    window.open(`https://wa.me/919897198189?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
})();

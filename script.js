document.addEventListener('DOMContentLoaded', function () {
  const navButtons = document.querySelectorAll('.nav-btn');
  const topDisplay = document.getElementById('top-display');
  const templates = {
    about: document.getElementById('about-template'),
    gallery: document.getElementById('gallery-template'),
    contact: document.getElementById('contact-template')
  };

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');
      showTemplate(target);
    });
    btn.addEventListener('keyup', (e) => {
      if (e.key === 'Enter') btn.click();
    });
  });

  function showTemplate(name) {
    const tpl = templates[name];
    if (!tpl) return;
    topDisplay.innerHTML = '';
    const clone = tpl.content.cloneNode(true);
    topDisplay.appendChild(clone);

    if (name === 'gallery') attachGalleryHandlers();
    topDisplay.focus();
  }

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function attachGalleryHandlers() {
    const imgs = document.querySelectorAll('#gallery-grid img');
    imgs.forEach(img => {
      img.addEventListener('click', () => openLightbox(img));
      img.addEventListener('keyup', (e) => { if (e.key === 'Enter') openLightbox(img); });
      img.setAttribute('tabindex', '0');
    });
  }

  function openLightbox(img) {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || '';
    lightboxCaption.textContent = img.alt || '';
    lightbox.setAttribute('aria-hidden', 'false');
    document.addEventListener('keydown', onKeyDown);
  }

  function closeLightbox() {
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
    lightboxCaption.textContent = '';
    document.removeEventListener('keydown', onKeyDown);
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') closeLightbox();
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === lightboxClose) closeLightbox();
  });
  lightboxClose.addEventListener('click', closeLightbox);

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

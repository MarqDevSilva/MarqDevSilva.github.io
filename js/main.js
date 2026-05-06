function initLightbox() {
  const lightbox = document.querySelector('.lightbox');
  if (!lightbox) return;

  const img = lightbox.querySelector('img');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  let currentList = [];
  let currentIndex = 0;

  function show(index) {
    if (currentList.length === 0) return;
    currentIndex = (index + currentList.length) % currentList.length;
    img.src = currentList[currentIndex];
    if (!lightbox.open) lightbox.showModal();
  }

  function close() {
    if (lightbox.open) lightbox.close();
    img.src = '';
  }

  document.querySelectorAll('.gallery').forEach((gallery) => {
    const items = Array.from(gallery.querySelectorAll('.item img'));
    const sources = items.map((t) => t.src);
    items.forEach((thumb, i) => {
      thumb.parentElement.addEventListener('click', () => {
        currentList = sources;
        show(i);
      });
    });
  });

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => show(currentIndex - 1));
  nextBtn.addEventListener('click', () => show(currentIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  lightbox.addEventListener('close', () => {
    img.src = '';
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.open) return;
    if (e.key === 'ArrowLeft') show(currentIndex - 1);
    if (e.key === 'ArrowRight') show(currentIndex + 1);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initLightbox();
});

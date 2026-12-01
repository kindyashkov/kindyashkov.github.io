const gallery = Array.from(document.querySelectorAll('.art-link'));
const viewer = document.querySelector('dialog');
const fullImage = viewer.querySelector('img');
const largeLink = viewer.querySelector('[data-full]');
const title = viewer.querySelector('#zoom-title');
let current = 0;

function showSpread(index) {
  current = (index + gallery.length) % gallery.length;
  const link = gallery[current];
  fullImage.src = link.href;
  fullImage.alt = link.querySelector('img').alt;
  title.textContent = link.dataset.title;
  largeLink.href = link.href;
}

if (typeof viewer.showModal === 'function') {
  gallery.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      showSpread(index);
      viewer.showModal();
    });
  });
  viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
  viewer.querySelector('[data-prev]').addEventListener('click', () => showSpread(current - 1));
  viewer.querySelector('[data-next]').addEventListener('click', () => showSpread(current + 1));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showSpread(current - 1);
    if (event.key === 'ArrowRight') showSpread(current + 1);
  });
}

const menu = document.querySelector('.mobile-nav');
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.open = false; }));

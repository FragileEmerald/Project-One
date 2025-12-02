document.addEventListener('DOMContentLoaded', () => {
  const API_KEY = 'nQmXq4eol6BvzWceLyGGLleKMnCw3uQKqvZavFmaSqwaTSSbBC1KnzYT';
  const PER_PAGE = 8;
  const categories = ['ocean', 'pearl', 'winter', 'space'];

  const gallery = document.getElementById('gallery-container');
  const buttons = document.querySelectorAll('.portfolio__filterbutton');
  const modal = document.querySelector('.gallery__modal');
  const modalImg = document.querySelector('.modal__image');
  const modalClose = document.querySelector('.modal__close');

  let loading = false;

  async function fetchCategoryImages(category) {
    const url = `https://api.pexels.com/v1/search?query=${category.toLowerCase()}&per_page=${PER_PAGE}`;
    const response = await fetch(url, { headers: { Authorization: API_KEY } });
    const data = await response.json();

    if (!data.photos?.length) return [];

    return data.photos.map(photo => ({
      src: { medium: photo.src.medium, large2x: photo.src.large2x },
      genre: category.toUpperCase()
    }));
  }

  async function fetchImages(category) {
    const categoriesToFetch = category === 'ALL' ? categories : [category];

    const allImages = await Promise.all(
      categoriesToFetch.map(categoryItem => fetchCategoryImages(categoryItem))
    );

    const images = allImages.flat();
    return category === 'ALL' ? shuffleArray(images).slice(0, PER_PAGE) : images;
  }

  function renderImages(renderedImage) {
    gallery.innerHTML = '';

    renderedImage.forEach(image => {
      const wrapper = document.createElement('div');
      wrapper.className = 'portfolio__galleryimage';
      wrapper.style.opacity = '0';

      const img = document.createElement('img');
      img.src = image.src.medium;

      const overlay = document.createElement('div');
      overlay.className = 'gallery__overlay';
      overlay.innerHTML = `
        <div class="gallery__title">Awesome Image</div>
        <div class="gallery__genre">${image.genre}</div>
      `;

      wrapper.appendChild(img);
      wrapper.appendChild(overlay);
      gallery.appendChild(wrapper);

      requestAnimationFrame(() => {
        wrapper.style.transition = 'opacity 0.3s ease';
        wrapper.style.opacity = '1';
      });

      wrapper.addEventListener('click', () => openModal(image.src.large2x));
    });
  }

  function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
  }

  async function applyFilter(category, event, filterButtons) {
    if (loading) return;
    loading = true;

    filterButtons.forEach(button => button.classList.remove('active'));
    const targetBtn = event ? event.target : filterButtons[0];
    targetBtn.classList.add('active');
    
    gallery.style.transition = 'opacity 0.2s ease';
    gallery.style.opacity = '0';

    const [newImages] = await Promise.all([
      fetchImages(category).then(shuffleArray),
      new Promise(resolve => setTimeout(resolve, 100))
    ]);
    renderImages(newImages);

    gallery.style.opacity = '1';
    loading = false;
  }


  function openModal(src) {
    modalImg.src = src;
    modal.classList.add('is-open');
    document.body.classList.add('modal-open');
  }

  function closeModal() {
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { 
    if (e.target === modal) closeModal(); 
  });

  document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

  buttons.forEach(button => {
    button.addEventListener('click', (event) => applyFilter(button.textContent, event, buttons));
  });

  applyFilter('ALL', null, buttons);
});

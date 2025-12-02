document.addEventListener('DOMContentLoaded', () => {

  let header = document.querySelector('.main__header');
  let arrowLeft = document.querySelector('.header__arrow-left');
  let arrowRight = document.querySelector('.header__arrow-right');
  let dots = document.querySelectorAll('.gallery__button');

  let images = [
    'url("images/HeaderImage1.png")',
    'url("images/HeaderImage2.png")',
    'url("images/HeaderImage3.png")'
  ];

  let currentIndex = 0;
  let interval;
  let isAnimating = false; 

    header.addEventListener('transitionend', () => {
    isAnimating = false;
  });

  function updateHeaderBackground() {
    header.style.backgroundImage = images[currentIndex];

    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentIndex);
    });
  }

    dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      if (isAnimating || index === currentIndex) return;
      isAnimating = true;

      currentIndex = index;
      updateHeaderBackground();
      resetAutoSlide();
    });
  });

  function startAutoSlide() {
    interval = setInterval(() => {
      nextSlide();
    }, 5000);
  }

  function resetAutoSlide() {
    clearInterval(interval);
    startAutoSlide();
  }

  function nextSlide() {
    if (isAnimating) return; 
    isAnimating = true;

    currentIndex = (currentIndex + 1) % images.length;
    updateHeaderBackground();
    resetAutoSlide();
  }

  function prevSlide() {
    if (isAnimating) return;
    isAnimating = true;

    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateHeaderBackground();
    resetAutoSlide();
  }

  arrowRight.addEventListener('click', nextSlide);
  arrowLeft.addEventListener('click', prevSlide);

  updateHeaderBackground();
  startAutoSlide();
});

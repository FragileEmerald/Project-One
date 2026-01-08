document.addEventListener("DOMContentLoaded", () => {
  const API_URL = "https://5a5c8568d6221a0012962cc5.mockapi.io/testimonials";

  const container = document.getElementById("reviewsContainer");
  const dotsContainer = document.getElementById("reviewsDots");

  const pagesCount = 5;
  const perPage = 2;
  const totalNeeded = pagesCount * perPage; 

  fetch(API_URL)
    .then(res => res.json())
    .then(allReviews => {
      // Было: allReviews.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      // Изменено в связи с иммутабельностью, чтобы не мутировать исходный массив.
      
      const sortedReviews = [...allReviews].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      const latestReviews = sortedReviews.slice(-totalNeeded);

      container.innerHTML = "";
      dotsContainer.innerHTML = "";

      for (let pageIndex = 0; pageIndex < pagesCount; pageIndex++) {
        const page = document.createElement("div");
        page.classList.add("reviews__page");
        if (pageIndex === 0) page.classList.add("active");

        const start = pageIndex * perPage;
        const end = start + perPage;
        const pageReviews = latestReviews.slice(start, end);

        pageReviews.forEach(fetchedReview => {
          const text = fetchedReview.review || "";
          const name = fetchedReview.name || fetchedReview.author || "";
          const avatar = fetchedReview.avatar || fetchedReview.image || "images/ReviewAvatars/default.webp";

          const reviewElement = document.createElement("div");
          reviewElement.classList.add("review");
          reviewElement.innerHTML = `
            <img src="${escapeHtml(avatar)}" class="review__avatar" alt="avatar of ${escapeHtml(name)}">
            <div class="review__textblock">
              <p class="review__text">${escapeHtml(text)}</p>
              <span class="reviewer__name">${escapeHtml(name)}</span>
              <div class="review__line"></div>
            </div>
          `;
          page.appendChild(reviewElement);
        });

        container.appendChild(page);

        const dot = document.createElement("span");
        dot.classList.add("reviews__dot");
        if (pageIndex === 0) dot.classList.add("active");
        dot.addEventListener("click", () => setActivePage(pageIndex));
        dotsContainer.appendChild(dot);
      }
    });

  function setActivePage(i) {
    document.querySelectorAll(".reviews__page").forEach((p, n) => {
      p.classList.toggle("active", n === i);
    });
    document.querySelectorAll(".reviews__dot").forEach((d, n) => {
      d.classList.toggle("active", n === i);
    });
  }

  function escapeHtml(str) {
    if (!str && str !== 0) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
});


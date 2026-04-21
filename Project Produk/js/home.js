document.addEventListener("DOMContentLoaded", () => {
  const store = window.HafisStore;

  if (!store) {
    return;
  }

  const products = store.catalog.products;
  const featured = [products[0], products[5], products[12], products[20], products[35], products[39], products[49], products[61]].filter(Boolean);

  store.renderProducts("featuredProducts", featured);

  const categoryContainer = document.getElementById("categoryHighlights");
  if (categoryContainer) {
    categoryContainer.innerHTML = store.catalog.categoryMeta
      .map(
        (category) => `
          <article class="category-card" data-reveal>
            <img src="${category.image}" alt="${category.label}" loading="lazy" />
            <div class="card-body">
              <span class="category-meta">${store.countByCategory(category.key)} produk</span>
              <h3>${category.label}</h3>
              <p class="muted-copy">${category.description}</p>
              <div class="hero-actions">
                <a class="button button-secondary" href="katalog.html?category=${category.key}">Lihat katalog</a>
              </div>
            </div>
          </article>
        `
      )
      .join("");
    store.revealElements();
  }

  const totalProducts = document.querySelector("[data-total-products]");
  const totalCategories = document.querySelector("[data-total-categories]");
  const totalWhatsapp = document.querySelector("[data-whatsapp-number]");

  if (totalProducts) {
    totalProducts.textContent = `${products.length}+`;
  }

  if (totalCategories) {
    totalCategories.textContent = `${store.catalog.categoryMeta.length}`;
  }

  if (totalWhatsapp) {
    totalWhatsapp.textContent = "+62 852-8153-4400";
    totalWhatsapp.setAttribute("aria-label", "Nomor WhatsApp toko +62 852-8153-4400");
  }
});

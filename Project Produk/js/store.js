(() => {
  const catalog = window.HafisCatalog || {
    products: [],
    buildWhatsAppLink: () => "#",
    buildGeneralWhatsAppLink: () => "#",
  };

  function createProductCard(product) {
    return `
      <article class="product-card" data-reveal>
        <div class="product-media">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
          <div class="product-badges">
            <span class="pill">${product.categoryLabel}</span>
          </div>
        </div>
        <div class="product-body">
          <h3>${product.name}</h3>
          <p class="product-copy">${product.description}</p>
          <div class="spec-list">
            <div class="spec-item">
              <span>Ukuran</span>
              <span>${product.size}</span>
            </div>
            <div class="spec-item">
              <span>Bahan</span>
              <span>${product.material}</span>
            </div>
          </div>
          <div class="product-footer">
            <div class="price-box">
              <small>Harga produk</small>
              <strong>${product.price}</strong>
            </div>
            <a class="button button-primary" href="${catalog.buildWhatsAppLink(product)}" target="_blank" rel="noopener noreferrer">
              Beli
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function revealElements() {
    const elements = document.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, instance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            instance.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    elements.forEach((element) => {
      if (!element.classList.contains("is-visible")) {
        observer.observe(element);
      }
    });
  }

  function renderProducts(containerId, items) {
    const container = document.getElementById(containerId);

    if (!container) {
      return;
    }

    if (!items.length) {
      container.innerHTML = '<div class="empty-state">Produk belum ditemukan. Coba ubah kata kunci atau pilih kategori lain.</div>';
      revealElements();
      return;
    }

    container.innerHTML = items.map(createProductCard).join("");
    revealElements();
  }

  function initHeader() {
    const header = document.querySelector(".site-header");
    const button = document.querySelector("[data-menu-toggle]");
    const menu = document.querySelector("[data-nav-menu]");

    if (header) {
      const syncHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
      syncHeader();
      window.addEventListener("scroll", syncHeader, { passive: true });
    }

    if (button && menu) {
      button.addEventListener("click", () => {
        const expanded = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!expanded));
        menu.classList.toggle("is-open");
      });

      menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          button.setAttribute("aria-expanded", "false");
          menu.classList.remove("is-open");
        });
      });
    }
  }

  function injectFloatingWhatsApp() {
    if (document.querySelector(".floating-whatsapp")) {
      return;
    }

    const link = document.createElement("a");
    link.className = "floating-whatsapp";
    link.href = catalog.buildGeneralWhatsAppLink();
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "Chat WhatsApp Hafis Olshop");
    link.innerHTML = '<img src="svg/whatsapp-logo.svg" alt="" /><span>Chat WhatsApp</span>';
    document.body.appendChild(link);
  }

  function setCurrentYear() {
    document.querySelectorAll("[data-current-year]").forEach((node) => {
      node.textContent = new Date().getFullYear();
    });
  }

  function countByCategory(categoryKey) {
    return catalog.products.filter((item) => item.category === categoryKey).length;
  }

  window.HafisStore = {
    catalog,
    renderProducts,
    revealElements,
    countByCategory,
  };

  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    injectFloatingWhatsApp();
    setCurrentYear();
    revealElements();
  });
})();

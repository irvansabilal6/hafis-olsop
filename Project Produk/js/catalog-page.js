document.addEventListener("DOMContentLoaded", () => {
  const store = window.HafisStore;
  const searchInput = document.getElementById("catalogSearch");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const summary = document.getElementById("catalogSummary");

  if (!store || !searchInput || !filterButtons.length || !summary) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get("category") || "all";
  let keyword = "";

  function getFilteredProducts() {
    return store.catalog.products.filter((product) => {
      const byCategory = activeCategory === "all" || product.category === activeCategory;
      const query = keyword.trim().toLowerCase();
      const haystack = `${product.name} ${product.categoryLabel} ${product.material} ${product.size}`.toLowerCase();
      const byKeyword = !query || haystack.includes(query);
      return byCategory && byKeyword;
    });
  }

  function syncButtons() {
    filterButtons.forEach((button) => {
      button.classList.toggle("is-active", button.dataset.filter === activeCategory);
    });
  }

  function render() {
    const results = getFilteredProducts();
    const label = activeCategory === "all" ? "semua kategori" : activeCategory;
    summary.textContent = `${results.length} produk ditemukan untuk ${label}.`;
    store.renderProducts("catalogProducts", results);
    syncButtons();
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.filter;
      render();
    });
  });

  searchInput.addEventListener("input", (event) => {
    keyword = event.target.value;
    render();
  });

  render();
});

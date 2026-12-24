/* Collection page rendering (men.html / women.html / category filtering) */
(function () {
  const PAGE_DEFAULTS = {
    Men: {
      title: "Men's Collection — MARION",
      heroTitle: "Elegant Styles<br>For Every Man",
      badge: "✦ Men Collection",
      heading: "Fresh fashion<br>for him",
      heroImg:
        "https://framerusercontent.com/images/sA3VeTybcoVw9K4C1rPzFocGCbE.jpg?width=1920&height=1280",
      fallbackImg: "./public/image/pic1.avif",
    },
    Women: {
      title: "Women's Collection — MARION",
      heroTitle: "Elegant Styles<br>For Every Woman",
      badge: "✦ Women Collection",
      heading: "Fresh fashion<br>for her",
      heroImg:
        "https://framerusercontent.com/images/rH7E1wwREkndNOG45hwTJTxqums.jpg?width=1920&height=1323",
      fallbackImg: "./public/image/pic2.avif",
    },
    Kids: {
      title: "Kids' Collection — MARION",
      heroTitle: "Modern Classics<br>For Kids",
      badge: "✦ Kids Collection",
      heading: "Playful style<br>made timeless",
      heroImg: "./public/image/pic3.avif",
      fallbackImg: "./public/image/pic3.avif",
    },
    All: {
      title: "All Collections — MARION",
      heroTitle: "Timeless Pieces<br>For Everyone",
      badge: "✦ Full Catalog",
      heading: "Explore every<br>MARION drop",
      heroImg: "./public/image/hero.avif",
      fallbackImg: "./public/image/hero.avif",
    },
  };

  let activeCategory = "Men";
  let searchQuery = "";
  let sortMode = "featured";

  function applyHeroMeta(category) {
    const meta = PAGE_DEFAULTS[category] || {
      title: `${category} — MARION`,
      heroTitle: `${window.MarionUI.escapeHTML(category)}<br>Collection`,
      badge: `✦ ${category}`,
      heading: `Curated ${window.MarionUI.escapeHTML(category)}<br>essentials`,
      heroImg: "./public/image/hero.avif",
      fallbackImg: "./public/image/hero.avif",
    };

    document.title = meta.title;
    const heroTitle = document.getElementById("collectionHeroTitle");
    const badge = document.getElementById("collectionBadge");
    const heading = document.getElementById("collectionHeading");
    const heroBg = document.getElementById("collectionHeroBg");

    if (heroTitle) heroTitle.innerHTML = meta.heroTitle;
    if (badge) badge.textContent = meta.badge;
    if (heading) heading.innerHTML = meta.heading;
    if (heroBg) {
      heroBg.src = meta.heroImg;
      heroBg.onerror = () => {
        heroBg.onerror = null;
        heroBg.src = meta.fallbackImg;
      };
    }
  }

  function renderCategoryPills() {
    const pillsEl = document.getElementById("categoryFilterPills");
    if (!pillsEl) return;
    const categories = ["All", ...window.MarionStore.getCategories().map((c) => c.category)];
    pillsEl.innerHTML = categories
      .map((cat) => {
        const isActive = cat.toLowerCase() === activeCategory.toLowerCase();
        return `
          <button type="button" data-cat-pill="${window.MarionUI.escapeHTML(cat)}"
            class="rounded-full px-4 py-1.5 text-sm font-medium transition ${
              isActive
                ? "bg-neutral-900 text-white shadow-sm"
                : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
            }">
            ${window.MarionUI.escapeHTML(cat)}
          </button>
        `;
      })
      .join("");

    pillsEl.querySelectorAll("[data-cat-pill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.catPill;
        applyHeroMeta(activeCategory);
        renderCategoryPills();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    const grid = document.getElementById("collectionGrid");
    const countLabel = document.getElementById("collectionCount");
    if (!grid) return;

    let list = window.MarionStore.getProductsByCategory(activeCategory);

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.proName.toLowerCase().includes(q) ||
          (p.proCategory || "").toLowerCase().includes(q)
      );
    }

    if (sortMode === "price-asc") {
      list = [...list].sort((a, b) => Number(a.proPrice) - Number(b.proPrice));
    } else if (sortMode === "price-desc") {
      list = [...list].sort((a, b) => Number(b.proPrice) - Number(a.proPrice));
    } else if (sortMode === "name-asc") {
      list = [...list].sort((a, b) => a.proName.localeCompare(b.proName));
    }

    if (countLabel) {
      countLabel.textContent = `${list.length} ${list.length === 1 ? "item" : "items"}`;
    }

    if (!list.length) {
      grid.innerHTML = `
        <div class="col-span-full rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 py-16 text-center">
          <i class="fa-solid fa-shirt mb-3 text-3xl text-neutral-300"></i>
          <p class="text-base font-medium text-neutral-800">No products found</p>
          <p class="mt-1 text-sm text-neutral-500">Try clearing your search or choosing another category.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = list
      .map((p) => window.MarionUI.createProductCardHTML(p, { showCartButton: true }))
      .join("");
    window.MarionUI.bindProductCardEvents(grid);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const defaultCat = document.body.dataset.defaultCategory || "Men";
    const params = new URLSearchParams(window.location.search);
    activeCategory = params.get("category") || defaultCat;

    applyHeroMeta(activeCategory);
    renderCategoryPills();
    renderProducts();

    const searchInput = document.getElementById("collectionSearch");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderProducts();
      });
    }

    const sortSelect = document.getElementById("collectionSort");
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        sortMode = e.target.value;
        renderProducts();
      });
    }

    document.addEventListener("marion:wishlist-updated", renderProducts);
  });
})();

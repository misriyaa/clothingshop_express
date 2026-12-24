/* Product details page (productdetails.html) */
(function () {
  let currentProduct = null;
  let selectedSize = "M";

  function renderSizeButtons() {
    const container = document.getElementById("sizeSelector");
    if (!container) return;
    const sizes = ["S", "M", "L", "XL"];
    container.innerHTML = sizes
      .map((sz) => {
        const active = sz === selectedSize;
        return `
          <button type="button" data-size="${sz}"
            class="min-w-[52px] rounded-full border px-4 py-2 text-sm font-medium transition ${
              active
                ? "border-neutral-900 bg-neutral-900 text-white"
                : "border-neutral-300 bg-white text-neutral-700 hover:border-neutral-900"
            }">
            ${sz}
          </button>
        `;
      })
      .join("");

    container.querySelectorAll("[data-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedSize = btn.dataset.size;
        renderSizeButtons();
      });
    });
  }

  function renderWishlistState() {
    const btn = document.getElementById("detailWishlistBtn");
    if (!btn || !currentProduct) return;
    const saved = window.MarionStore.isWishlisted(currentProduct.id);
    btn.innerHTML = `<i class="${saved ? "fa-solid text-rose-500" : "fa-regular"} fa-heart"></i> ${
      saved ? "Saved in Wishlist" : "Save to Wishlist"
    }`;
  }

  function renderRelated(product) {
    const grid = document.getElementById("relatedProductsGrid");
    if (!grid) return;
    const related = window.MarionStore.getActiveProducts()
      .filter((p) => p.id !== product.id)
      .sort((a, b) => {
        const aSame = a.proCategory === product.proCategory ? -1 : 0;
        const bSame = b.proCategory === product.proCategory ? -1 : 0;
        return aSame - bSame;
      })
      .slice(0, 3);
    grid.innerHTML = related
      .map((p) => window.MarionUI.createProductCardHTML(p, { showCartButton: true }))
      .join("");
    window.MarionUI.bindProductCardEvents(grid);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("productid");
    currentProduct = id
      ? window.MarionStore.getProductById(id)
      : window.MarionStore.getActiveProducts()[0];

    const content = document.getElementById("productDetailContent");
    const notFound = document.getElementById("productNotFound");

    if (!currentProduct) {
      if (content) content.classList.add("hidden");
      if (notFound) notFound.classList.remove("hidden");
      return;
    }

    document.title = `${currentProduct.proName} — MARION`;

    const img = document.getElementById("detailImage");
    const nameEl = document.getElementById("detailName");
    const categoryEl = document.getElementById("detailCategory");
    const priceEl = document.getElementById("detailPrice");
    const oldPriceEl = document.getElementById("detailOldPrice");
    const descEl = document.getElementById("detailDescription");
    const qtyInput = document.getElementById("detailQty");
    const crumbCat = document.getElementById("crumbCategory");

    if (img) {
      img.src = currentProduct.image;
      img.alt = currentProduct.proName;
      img.onerror = () => {
        img.onerror = null;
        img.src = window.MarionStore.DEFAULT_FALLBACK_IMAGE;
      };
    }
    if (nameEl) nameEl.textContent = currentProduct.proName;
    if (categoryEl) categoryEl.textContent = currentProduct.proCategory;
    if (crumbCat) {
      crumbCat.textContent = currentProduct.proCategory;
      crumbCat.href =
        currentProduct.proCategory === "Women"
          ? "./women.html"
          : `./men.html?category=${encodeURIComponent(currentProduct.proCategory)}`;
    }
    if (priceEl) priceEl.textContent = window.MarionStore.formatPrice(currentProduct.proPrice);
    if (oldPriceEl) {
      if (currentProduct.oldPrice && currentProduct.oldPrice > currentProduct.proPrice) {
        oldPriceEl.textContent = window.MarionStore.formatPrice(currentProduct.oldPrice);
      } else {
        oldPriceEl.classList.add("hidden");
      }
    }
    if (descEl) {
      descEl.textContent =
        currentProduct.description ||
        "Comfortable and stylish essential crafted from premium everyday fabric.";
    }

    renderSizeButtons();
    renderWishlistState();
    renderRelated(currentProduct);

    document.getElementById("qtyMinus")?.addEventListener("click", () => {
      qtyInput.value = Math.max(1, (parseInt(qtyInput.value, 10) || 1) - 1);
    });
    document.getElementById("qtyPlus")?.addEventListener("click", () => {
      qtyInput.value = Math.min(99, (parseInt(qtyInput.value, 10) || 1) + 1);
    });

    document.getElementById("detailWishlistBtn")?.addEventListener("click", () => {
      const { added } = window.MarionStore.toggleWishlist(currentProduct.id);
      renderWishlistState();
      window.MarionUI.updateBadges();
      window.MarionUI.showToast(added ? "Saved to wishlist" : "Removed from wishlist", added ? "success" : "dark");
    });

    document.getElementById("addToCartBtn")?.addEventListener("click", () => {
      const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
      const res = window.MarionStore.addToCart(currentProduct.id, qty, selectedSize);
      if (!res.error) {
        window.MarionUI.updateBadges();
        window.MarionUI.showToast(
          `Added ${qty} × ${currentProduct.proName} (${selectedSize}) to cart`,
          "success"
        );
      }
    });

    document.getElementById("buyNowBtn")?.addEventListener("click", () => {
      const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
      const res = window.MarionStore.addToCart(currentProduct.id, qty, selectedSize);
      if (!res.error) {
        window.location.href = "./cart.html";
      }
    });

    document.addEventListener("marion:wishlist-updated", () => {
      renderWishlistState();
      renderRelated(currentProduct);
    });
  });
})();

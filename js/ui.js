/* Shared UI helpers: navbar mobile menu, cart/wishlist badges, wishlist drawer, toast */
(function () {
  function escapeHTML(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function ensureToastContainer() {
    let container = document.getElementById("marion-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "marion-toast-container";
      container.className =
        "fixed bottom-5 right-5 z-[100] flex flex-col gap-2 pointer-events-none max-w-sm";
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(message, type = "dark") {
    const container = ensureToastContainer();
    const styles = {
      dark: "bg-neutral-900 text-white",
      success: "bg-emerald-600 text-white",
      error: "bg-rose-600 text-white",
    };
    const icons = {
      dark: "fa-circle-info",
      success: "fa-check-circle",
      error: "fa-circle-exclamation",
    };
    const el = document.createElement("div");
    el.className = `toast-enter pointer-events-auto flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-medium shadow-lg ${
      styles[type] || styles.dark
    }`;
    el.innerHTML = `<i class="fa-solid ${icons[type] || icons.dark}"></i><span>${escapeHTML(
      message
    )}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.transition = "opacity 0.25s ease, transform 0.25s ease";
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  function updateBadges() {
    if (!window.MarionStore) return;
    const cartCount = window.MarionStore.getCartCount();
    const wishlistCount = window.MarionStore.getWishlist().filter((id) =>
      Boolean(window.MarionStore.getProductById(id))
    ).length;

    document.querySelectorAll("[data-cart-badge]").forEach((badge) => {
      badge.textContent = cartCount;
      badge.classList.toggle("hidden", cartCount === 0);
    });

    document.querySelectorAll("[data-wishlist-badge]").forEach((badge) => {
      badge.textContent = wishlistCount;
      badge.classList.toggle("hidden", wishlistCount === 0);
    });

    const user = window.MarionStore.getCurrentUser();
    document.querySelectorAll("[data-user-link]").forEach((link) => {
      link.href = user ? "./profile.html" : "./login.html";
      link.title = user ? `Profile (${user.username})` : "Login";
    });
  }

  function ensureWishlistDrawer() {
    let backdrop = document.getElementById("marion-wishlist-drawer");
    if (backdrop) return backdrop;

    backdrop = document.createElement("div");
    backdrop.id = "marion-wishlist-drawer";
    backdrop.className = "fixed inset-0 z-[90] hidden bg-black/50 backdrop-blur-[2px]";
    backdrop.innerHTML = `
      <div class="ml-auto flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div class="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
          <h2 class="text-lg font-semibold text-neutral-900">
            <i class="fa-solid fa-heart mr-2 text-rose-500"></i>Saved Items
          </h2>
          <button type="button" data-close-wishlist class="flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900" aria-label="Close wishlist">
            <i class="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>
        <div id="marion-wishlist-body" class="flex-1 overflow-y-auto p-6"></div>
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop || e.target.closest("[data-close-wishlist]")) {
        backdrop.classList.add("hidden");
      }
    });

    return backdrop;
  }

  function renderWishlistDrawer() {
    const body = document.getElementById("marion-wishlist-body");
    if (!body) return;
    const ids = window.MarionStore.getWishlist();
    const products = ids
      .map((id) => window.MarionStore.getProductById(id))
      .filter(Boolean);

    if (!products.length) {
      body.innerHTML = `
        <div class="flex h-full flex-col items-center justify-center text-center text-neutral-500">
          <div class="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-2xl text-neutral-400">
            <i class="fa-regular fa-heart"></i>
          </div>
          <p class="font-medium text-neutral-800">Your wishlist is empty</p>
          <p class="mt-1 text-sm">Tap the heart icon on any piece to save it here.</p>
        </div>
      `;
      return;
    }

    body.innerHTML = `
      <div class="flex flex-col divide-y divide-neutral-200">
        ${products
          .map(
            (p) => `
          <div class="flex items-center gap-4 py-4 first:pt-0">
            <a href="./productdetails.html?productid=${encodeURIComponent(p.id)}" class="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
              <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.proName)}" class="h-full w-full object-cover" onerror="this.onerror=null;this.src='${window.MarionStore.DEFAULT_FALLBACK_IMAGE}'">
            </a>
            <div class="min-w-0 flex-1">
              <a href="./productdetails.html?productid=${encodeURIComponent(p.id)}" class="block truncate font-medium text-neutral-900 hover:underline">${escapeHTML(p.proName)}</a>
              <p class="mt-0.5 text-xs uppercase tracking-wide text-neutral-500">${escapeHTML(p.proCategory)}</p>
              <p class="mt-1 font-semibold text-neutral-900">${window.MarionStore.formatPrice(p.proPrice)}</p>
              <div class="mt-2 flex items-center gap-2">
                <button type="button" data-wish-add-cart="${escapeHTML(p.id)}" class="rounded-full bg-neutral-900 px-3 py-1 text-xs font-medium text-white transition hover:bg-neutral-700">Add to Cart</button>
                <button type="button" data-wish-remove="${escapeHTML(p.id)}" class="text-xs font-medium text-rose-500 hover:text-rose-700">Remove</button>
              </div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    body.querySelectorAll("[data-wish-add-cart]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const res = window.MarionStore.addToCart(btn.dataset.wishAddCart, 1, "M");
        if (!res.error) {
          showToast(`Added "${res.product.proName}" to cart`, "success");
          updateBadges();
        }
      });
    });

    body.querySelectorAll("[data-wish-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.MarionStore.toggleWishlist(btn.dataset.wishRemove);
        renderWishlistDrawer();
        updateBadges();
        document.dispatchEvent(new CustomEvent("marion:wishlist-updated"));
      });
    });
  }

  function openWishlist() {
    const drawer = ensureWishlistDrawer();
    renderWishlistDrawer();
    drawer.classList.remove("hidden");
  }

  function createProductCardHTML(product, { showCartButton = true, badgeText = "" } = {}) {
    const wishlisted = window.MarionStore.isWishlisted(product.id);
    const oldPrice =
      product.oldPrice && Number(product.oldPrice) > Number(product.proPrice)
        ? `<span class="ml-2 text-sm font-normal text-neutral-400 line-through">${window.MarionStore.formatPrice(
            product.oldPrice
          )}</span>`
        : "";
    return `
      <article class="product-card group relative overflow-hidden rounded-2xl bg-neutral-100 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
        <div class="absolute inset-x-3 top-3 z-10 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <button type="button" data-wishlist-toggle="${escapeHTML(product.id)}"
              class="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-base shadow-sm backdrop-blur transition hover:scale-105 ${
                wishlisted ? "text-rose-500" : "text-neutral-600 hover:text-rose-500"
              }" aria-label="Toggle wishlist">
              <i class="${wishlisted ? "fa-solid" : "fa-regular"} fa-heart"></i>
            </button>
            ${
              badgeText
                ? `<span class="rounded-full bg-neutral-900/90 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">${escapeHTML(
                    badgeText
                  )}</span>`
                : ""
            }
          </div>
          ${
            showCartButton
              ? `<button type="button" data-quick-cart="${escapeHTML(product.id)}"
                  class="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-800 shadow-sm backdrop-blur transition hover:scale-105 hover:bg-neutral-900 hover:text-white"
                  aria-label="Add to cart" title="Add to cart">
                  <i class="fa-solid fa-cart-plus text-sm"></i>
                </button>`
              : ""
          }
        </div>
        <a href="./productdetails.html?productid=${encodeURIComponent(
          product.id
        )}" class="block h-80 w-full overflow-hidden bg-neutral-200 sm:h-96">
          <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.proName)}"
            class="product-img h-full w-full object-cover"
            onerror="this.onerror=null;this.src='${window.MarionStore.DEFAULT_FALLBACK_IMAGE}'">
        </a>
        <div class="flex items-center justify-between gap-3 bg-neutral-100 px-4 py-3.5">
          <div class="min-w-0">
            <a href="./productdetails.html?productid=${encodeURIComponent(
              product.id
            )}" class="block truncate text-base font-medium text-neutral-900 hover:underline">${escapeHTML(
              product.proName
            )}</a>
            <p class="mt-0.5 text-sm font-bold text-neutral-900">
              ${window.MarionStore.formatPrice(product.proPrice)}${oldPrice}
            </p>
          </div>
          <span class="shrink-0 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-600">${escapeHTML(
            product.proCategory
          )}</span>
        </div>
      </article>
    `;
  }

  function bindProductCardEvents(container) {
    if (!container) return;
    container.querySelectorAll("[data-wishlist-toggle]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const id = btn.dataset.wishlistToggle;
        const { added } = window.MarionStore.toggleWishlist(id);
        const icon = btn.querySelector("i");
        if (icon) {
          icon.className = `${added ? "fa-solid" : "fa-regular"} fa-heart`;
        }
        btn.classList.toggle("text-rose-500", added);
        btn.classList.toggle("text-neutral-600", !added);
        updateBadges();
        showToast(added ? "Saved to wishlist" : "Removed from wishlist", added ? "success" : "dark");
      });
    });

    container.querySelectorAll("[data-quick-cart]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const res = window.MarionStore.addToCart(btn.dataset.quickCart, 1, "M");
        if (!res.error) {
          updateBadges();
          showToast(`Added "${res.product.proName}" to cart`, "success");
        }
      });
    });
  }

  function toggleMenu() {
    const menu = document.getElementById("mobileMenu");
    if (menu) menu.classList.toggle("hidden");
  }

  function initCommonUI() {
    updateBadges();
    document.querySelectorAll("[data-mobile-menu-toggle]").forEach((btn) => {
      btn.addEventListener("click", toggleMenu);
    });
    document.querySelectorAll("[data-open-wishlist]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openWishlist();
      });
    });
  }

  window.MarionUI = {
    escapeHTML,
    showToast,
    updateBadges,
    openWishlist,
    toggleMenu,
    createProductCardHTML,
    bindProductCardEvents,
  };

  window.toggleMenu = toggleMenu;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCommonUI);
  } else {
    initCommonUI();
  }
})();

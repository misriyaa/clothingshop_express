/* Shopping cart page (cart.html) */
(function () {
  function renderCart() {
    const itemsContainer = document.getElementById("cartItemsList");
    const emptyState = document.getElementById("cartEmptyState");
    const layout = document.getElementById("cartContentLayout");
    const subtotalEl = document.getElementById("summarySubtotal");
    const shippingEl = document.getElementById("summaryShipping");
    const totalEl = document.getElementById("summaryTotal");
    const freeShippingHint = document.getElementById("freeShippingHint");
    const checkoutBtn = document.getElementById("checkoutBtn");

    const items = window.MarionStore.getCartItems();
    const totals = window.MarionStore.getCartTotals();

    if (!items.length) {
      layout?.classList.add("hidden");
      emptyState?.classList.remove("hidden");
      window.MarionUI.updateBadges();
      return;
    }

    layout?.classList.remove("hidden");
    emptyState?.classList.add("hidden");

    if (itemsContainer) {
      itemsContainer.innerHTML = items
        .map((item) => {
          const lineTotal = Number(item.product.proPrice) * item.quantity;
          return `
            <div class="grid grid-cols-[84px_1fr] gap-4 border-b border-neutral-200 py-5 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[100px_1fr_auto] sm:items-center sm:gap-5">
              <a href="./productdetails.html?productid=${encodeURIComponent(item.product.id)}" class="h-24 w-full overflow-hidden rounded-xl bg-neutral-100">
                <img src="${window.MarionUI.escapeHTML(item.product.image)}"
                  alt="${window.MarionUI.escapeHTML(item.product.proName)}"
                  onerror="this.onerror=null;this.src='${window.MarionStore.DEFAULT_FALLBACK_IMAGE}'"
                  class="h-full w-full object-cover">
              </a>
              <div class="min-w-0">
                <a href="./productdetails.html?productid=${encodeURIComponent(item.product.id)}" class="block truncate text-base font-semibold text-neutral-900 hover:underline">
                  ${window.MarionUI.escapeHTML(item.product.proName)}
                </a>
                <p class="mt-0.5 text-sm text-neutral-500">
                  ${window.MarionStore.formatPrice(item.product.proPrice)} · Size <span class="font-medium text-neutral-700">${window.MarionUI.escapeHTML(item.size || "M")}</span>
                </p>
                <div class="mt-3 flex flex-wrap items-center gap-3">
                  <div class="inline-flex items-center gap-2 rounded-full bg-neutral-100 p-1">
                    <button type="button" data-qty-minus="${window.MarionUI.escapeHTML(item.id)}"
                      class="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-900 text-xs font-bold text-white transition hover:bg-neutral-700" aria-label="Decrease quantity">−</button>
                    <span class="min-w-[20px] text-center text-sm font-semibold">${item.quantity}</span>
                    <button type="button" data-qty-plus="${window.MarionUI.escapeHTML(item.id)}"
                      class="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-900 text-xs font-bold text-white transition hover:bg-neutral-700" aria-label="Increase quantity">+</button>
                  </div>
                  <button type="button" data-remove-cart="${window.MarionUI.escapeHTML(item.id)}"
                    class="rounded-full bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-600 transition hover:bg-rose-500 hover:text-white">
                    <i class="fa-regular fa-trash-can mr-1"></i>Remove
                  </button>
                </div>
              </div>
              <div class="col-span-2 text-right text-base font-bold text-neutral-900 sm:col-span-1">
                ${window.MarionStore.formatPrice(lineTotal)}
              </div>
            </div>
          `;
        })
        .join("");

      itemsContainer.querySelectorAll("[data-qty-minus]").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.MarionStore.updateCartQuantity(btn.dataset.qtyMinus, -1);
          renderCart();
        });
      });

      itemsContainer.querySelectorAll("[data-qty-plus]").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.MarionStore.updateCartQuantity(btn.dataset.qtyPlus, 1);
          renderCart();
        });
      });

      itemsContainer.querySelectorAll("[data-remove-cart]").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.MarionStore.removeFromCart(btn.dataset.removeCart);
          window.MarionUI.showToast("Item removed from cart");
          renderCart();
        });
      });
    }

    if (subtotalEl) subtotalEl.textContent = window.MarionStore.formatPrice(totals.subtotal);
    if (shippingEl) {
      shippingEl.textContent =
        totals.shipping === 0 ? "Free" : window.MarionStore.formatPrice(totals.shipping);
    }
    if (totalEl) totalEl.textContent = window.MarionStore.formatPrice(totals.total);

    if (freeShippingHint) {
      const remaining = window.MarionStore.FREE_SHIPPING_THRESHOLD - totals.subtotal;
      if (remaining > 0) {
        freeShippingHint.textContent = `Add ${window.MarionStore.formatPrice(remaining)} more for free shipping.`;
        freeShippingHint.className = "mt-3 rounded-xl bg-neutral-100 px-3.5 py-2.5 text-xs text-neutral-600";
      } else {
        freeShippingHint.innerHTML = `<i class="fa-solid fa-check mr-1.5 text-emerald-600"></i>You unlocked free shipping!`;
        freeShippingHint.className = "mt-3 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-700";
      }
    }

    if (checkoutBtn) checkoutBtn.disabled = false;
    window.MarionUI.updateBadges();
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderCart();

    const modal = document.getElementById("orderSuccessModal");
    const orderIdEl = document.getElementById("confirmedOrderId");
    const orderTotalEl = document.getElementById("confirmedOrderTotal");

    document.getElementById("checkoutBtn")?.addEventListener("click", () => {
      const res = window.MarionStore.placeOrder();
      if (res.error) {
        window.MarionUI.showToast(res.error, "error");
        return;
      }
      if (orderIdEl) orderIdEl.textContent = res.order.id;
      if (orderTotalEl) orderTotalEl.textContent = window.MarionStore.formatPrice(res.order.total);
      modal?.classList.remove("hidden");
      renderCart();
    });

    document.getElementById("closeOrderModal")?.addEventListener("click", () => {
      modal?.classList.add("hidden");
    });
  });
})();

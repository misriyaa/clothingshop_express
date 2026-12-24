/* Landing page rendering (index.html) */
(function () {
  let showAllLatest = false;

  function renderLandingProducts() {
    const products = window.MarionStore.getActiveProducts();
    const topGrid = document.getElementById("newArrivalsGrid");
    const latestGrid = document.getElementById("latestDropGrid");
    const seeAllBtn = document.getElementById("seeAllLatestBtn");

    if (topGrid) {
      const topThree = products.slice(0, 3);
      topGrid.innerHTML = topThree.length
        ? topThree
            .map((p) => window.MarionUI.createProductCardHTML(p, { showCartButton: true }))
            .join("")
        : `<p class="col-span-full py-12 text-center text-neutral-500">No products available right now.</p>`;
      window.MarionUI.bindProductCardEvents(topGrid);
    }

    if (latestGrid) {
      const rest = products.slice(3);
      const visible = showAllLatest ? rest : rest.slice(0, 6);
      latestGrid.innerHTML = visible.length
        ? visible
            .map((p) =>
              window.MarionUI.createProductCardHTML(p, {
                showCartButton: true,
                badgeText: "✦ New",
              })
            )
            .join("")
        : `<p class="col-span-full py-12 text-center text-neutral-500">More seasonal arrivals coming soon.</p>`;
      window.MarionUI.bindProductCardEvents(latestGrid);

      if (seeAllBtn) {
        if (rest.length <= 6) {
          seeAllBtn.textContent = "Shop Men & Women";
        } else {
          seeAllBtn.textContent = showAllLatest ? "Show less" : `See all (${rest.length}) drops`;
        }
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderLandingProducts();

    const seeAllBtn = document.getElementById("seeAllLatestBtn");
    if (seeAllBtn) {
      seeAllBtn.addEventListener("click", () => {
        const restCount = Math.max(0, window.MarionStore.getActiveProducts().length - 3);
        if (restCount <= 6) {
          window.location.href = "./men.html?category=All";
          return;
        }
        showAllLatest = !showAllLatest;
        renderLandingProducts();
      });
    }

    document.addEventListener("marion:wishlist-updated", renderLandingProducts);
  });
})();

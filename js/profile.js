/* User Profile page (profile.html) */
(function () {
  function renderProfile(user) {
    const avatarImg = document.getElementById("profileAvatar");
    const avatarFallback = document.getElementById("profileAvatarFallback");
    const nameEl = document.getElementById("profileDisplayName");
    const roleEl = document.getElementById("profileRoleLabel");

    if (user.image) {
      avatarImg.src = user.image;
      avatarImg.classList.remove("hidden");
      avatarFallback.classList.add("hidden");
      avatarImg.onerror = () => {
        avatarImg.classList.add("hidden");
        avatarFallback.classList.remove("hidden");
      };
    } else {
      avatarImg.classList.add("hidden");
      avatarFallback.classList.remove("hidden");
      const initials = (user.username || "M")
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
      avatarFallback.textContent = initials;
    }

    nameEl.textContent = user.username;
    roleEl.textContent = "Customer Profile";

    document.getElementById("infoUsername").textContent = user.username || "—";
    document.getElementById("infoEmail").textContent = user.email || "—";
    document.getElementById("infoPhone").textContent = user.phone || "—";
    document.getElementById("infoCity").textContent = user.city || "—";

    const form = document.getElementById("editProfileForm");
    if (form) {
      form.username.value = user.username || "";
      form.email.value = user.email || "";
      form.phone.value = user.phone || "";
      form.city.value = user.city || "";
      form.address.value = user.address || "";
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    let user = window.MarionStore.getCurrentUser();
    if (!user) {
      window.location.href = "./login.html";
      return;
    }

    renderProfile(user);

    const avatarInput = document.getElementById("profileAvatarInput");
    avatarInput?.addEventListener("change", async () => {
      const file = avatarInput.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await window.MarionStore.fileToDataURL(file);
        const res = window.MarionStore.updateProfile(user.id, { image: dataUrl });
        if (!res.error) {
          user = res.user;
          renderProfile(user);
          window.MarionUI.showToast("Profile photo updated", "success");
        }
      } catch {
        window.MarionUI.showToast("Failed to update photo", "error");
      }
    });

    document.getElementById("editProfileForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const form = e.target;
      const res = window.MarionStore.updateProfile(user.id, {
        username: form.username.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        city: form.city.value.trim(),
        address: form.address.value.trim(),
      });
      if (res.error) {
        window.MarionUI.showToast(res.error, "error");
        return;
      }
      user = res.user;
      renderProfile(user);
      window.MarionUI.updateBadges();
      window.MarionUI.showToast("Profile changes saved", "success");
    });

    document.getElementById("logoutBtn")?.addEventListener("click", () => {
      window.MarionStore.logout();
      window.location.href = "./index.html";
    });
  });
})();

/* Login and Signup pages (login.html, signup.html) */
(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    if (loginForm) {
      if (window.MarionStore.getCurrentUser()) {
        window.location.href = "./profile.html";
        return;
      }

      const errorBox = document.getElementById("authError");
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = loginForm.loginemail.value;
        const password = loginForm.loginpassword.value;
        const res = window.MarionStore.login(email, password);
        if (res.error) {
          if (errorBox) {
            errorBox.textContent = res.error;
            errorBox.classList.remove("hidden");
          }
          return;
        }
        window.location.href = "./index.html";
      });

      document.querySelectorAll("[data-fill-demo]").forEach((btn) => {
        btn.addEventListener("click", () => {
          loginForm.loginemail.value = btn.dataset.email;
          loginForm.loginpassword.value = btn.dataset.password;
          errorBox?.classList.add("hidden");
        });
      });
    }

    if (signupForm) {
      const errorBox = document.getElementById("authError");
      const fileInput = document.getElementById("signupImage");
      const preview = document.getElementById("signupPreview");
      let uploadedDataURL = "";

      fileInput?.addEventListener("change", async () => {
        const file = fileInput.files?.[0];
        if (!file) return;
        try {
          uploadedDataURL = await window.MarionStore.fileToDataURL(file);
          if (preview) {
            preview.src = uploadedDataURL;
            preview.classList.remove("hidden");
          }
        } catch {
          window.MarionUI.showToast("Could not load image file.", "error");
        }
      });

      signupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const res = window.MarionStore.signup({
          username: signupForm.username.value,
          email: signupForm.email.value,
          phone: signupForm.phone.value,
          password: signupForm.password.value,
          image: uploadedDataURL,
        });
        if (res.error) {
          if (errorBox) {
            errorBox.textContent = res.error;
            errorBox.classList.remove("hidden");
          }
          return;
        }
        window.location.href = "./profile.html";
      });
    }
  });
})();

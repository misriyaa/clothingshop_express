/* MARION localStorage Store (client-side catalog, auth, cart, wishlist & orders) */
(function () {
  const KEYS = {
    products: "marion_products_v1",
    categories: "marion_categories_v1",
    users: "marion_users_v1",
    currentUser: "marion_current_user_v1",
    carts: "marion_carts_v1",
    wishlist: "marion_wishlist_v1",
    orders: "marion_orders_v1",
  };

  const DEFAULT_CATEGORIES = [
    { id: "cat-men", category: "Men" },
    { id: "cat-women", category: "Women" },
    { id: "cat-kids", category: "Kids" },
  ];

  const DEFAULT_PRODUCTS = [
    {
      id: "prod-1",
      proName: "Relaxed Black Cuban Shirt",
      proCategory: "Men",
      proPrice: 58,
      oldPrice: 79,
      image: "./public/image/1772424452905--473Wx593H-443391822-black-MODEL1.avif",
      description: "Breathable short-sleeve camp collar shirt tailored with contrast horn-effect buttons for effortless everyday layering.",
    },
    {
      id: "prod-2",
      proName: "Ivory Tie-Front Mini Dress",
      proCategory: "Women",
      proPrice: 74,
      oldPrice: 98,
      image: "./public/image/1772423110931--473Wx593H-443389039-white-MODEL.avif",
      description: "Textured ivory woven mini dress with puff sleeves, soft waist gathering, and an adjustable tie-front neckline.",
    },
    {
      id: "prod-3",
      proName: "Double-Breasted Leather Peacoat",
      proCategory: "Men",
      proPrice: 165,
      oldPrice: 210,
      image: "./public/image/pic1.avif",
      description: "Structured matte-black faux leather peacoat with wide notch lapels and brushed metallic buttons for crisp seasonal outerwear.",
    },
    {
      id: "prod-4",
      proName: "Cropped Leather Biker Jacket",
      proCategory: "Women",
      proPrice: 178,
      oldPrice: 220,
      image: "./public/image/pic2.avif",
      description: "Relaxed-shoulder moto jacket in supple grained leather with asymmetric silver zip closure and ribbed hem.",
    },
    {
      id: "prod-5",
      proName: "Mandarin Collar Pastel Shirt",
      proCategory: "Men",
      proPrice: 52,
      oldPrice: 72,
      image: "./public/image/1772423028297--473Wx593H-443392650-lgtyellow-MODEL.avif",
      description: "Lightweight pastel yellow short-sleeve shirt finished with crisp white piping along the placket and cuffs.",
    },
    {
      id: "prod-6",
      proName: "Pastel Organza Puff Dress",
      proCategory: "Women",
      proPrice: 89,
      oldPrice: 115,
      image: "./public/image/1772430700404--473Wx593H-443384425-skyblue-MODEL.avif",
      description: "Sheer watercolor organza mini dress designed with voluminous puff sleeves and a sweetheart bodice silhouette.",
    },
    {
      id: "prod-7",
      proName: "Khaki Wide-Leg Cargo Trousers",
      proCategory: "Men",
      proPrice: 68,
      oldPrice: 88,
      image: "./public/image/1773035915462--473Wx593H-443388019-khaki-MODEL.avif",
      description: "Relaxed utility cargo pants cut from smooth cotton twill featuring gusseted flap pockets and an elastic drawstring waist.",
    },
    {
      id: "prod-8",
      proName: "Ice Blue Distressed Wide Jeans",
      proCategory: "Women",
      proPrice: 79,
      oldPrice: 99,
      image: "./public/image/1773035634776--473Wx593H-443388626-iceblue-MODEL.avif",
      description: "High-waisted rigid denim jeans in a cool ice-blue wash with subtle knee distressing and a clean wide-leg drape.",
    },
    {
      id: "prod-9",
      proName: "Mid-Blue Flared Denim Jeans",
      proCategory: "Men",
      proPrice: 72,
      oldPrice: 94,
      image: "./public/image/1773036049529--473Wx593H-443385583-midblue-MODEL.avif",
      description: "Vintage-washed mid-blue denim cut with a relaxed thigh and subtle bootcut flare for modern proportion.",
    },
    {
      id: "prod-10",
      proName: "Ribbon Print Wide-Leg Jeans",
      proCategory: "Women",
      proPrice: 82,
      oldPrice: 105,
      image: "./public/image/1773035753922--473Wx593H-443391365-lightblue-MODEL.avif",
      description: "Playful light-wash straight-wide jeans decorated with tonal white ribbon motifs down both legs.",
    },
    {
      id: "prod-11",
      proName: "Floral Strapless Maxi Dress",
      proCategory: "Women",
      proPrice: 96,
      oldPrice: 125,
      image: "./public/image/1773035856275--473Wx593H-443390545-yellow-MODEL.avif",
      description: "Fluid strapless maxi dress with a soft gathered bust and warm botanical watercolor print.",
    },
    {
      id: "prod-12",
      proName: "Emerald Velvet Tailored Blazer",
      proCategory: "Kids",
      proPrice: 84,
      oldPrice: 110,
      image: "./public/image/pic3.avif",
      description: "Plush emerald green velvet occasion blazer tailored with sharp peak lapels and a single-button closure.",
    },
    {
      id: "prod-13",
      proName: "Monochrome Striped Knit Tee",
      proCategory: "Men",
      proPrice: 49,
      oldPrice: 65,
      image: "./public/image/pic4.avif",
      description: "Textured black-and-white vertical stripe knit crewneck tee finished with solid ribbed trim.",
    },
    {
      id: "prod-14",
      proName: "Tailored Noir Single Blazer",
      proCategory: "Women",
      proPrice: 138,
      oldPrice: 175,
      image: "./public/image/1772035813994-pic6.avif",
      description: "Clean single-breasted wool-blend blazer in jet black with structured shoulders and welt pockets.",
    },
    {
      id: "prod-15",
      proName: "Black Belted Maxi Dress",
      proCategory: "Women",
      proPrice: 88,
      oldPrice: 112,
      image: "./public/image/1772380242105-pic7.avif",
      description: "Soft jersey short-sleeve maxi dress with a cinched drawstring waist for all-day comfort and polish.",
    },
  ];

  const DEFAULT_USERS = [
    {
      id: "user-demo",
      username: "Alex Rivera",
      email: "user@marion.com",
      phone: "+1 555 014 2828",
      password: "user123",
      city: "Los Angeles",
      address: "7420 Melrose Ave, Los Angeles, CA 90046",
      image: "./public/image/pic1.avif",
    },
  ];

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function generateId(prefix) {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function ensureSeed() {
    if (!localStorage.getItem(KEYS.categories)) {
      writeJSON(KEYS.categories, DEFAULT_CATEGORIES);
    }
    if (!localStorage.getItem(KEYS.products)) {
      writeJSON(KEYS.products, DEFAULT_PRODUCTS);
    }
    if (!localStorage.getItem(KEYS.users)) {
      writeJSON(KEYS.users, DEFAULT_USERS);
    }
    if (!localStorage.getItem(KEYS.carts)) {
      writeJSON(KEYS.carts, {});
    }
    if (!localStorage.getItem(KEYS.wishlist)) {
      writeJSON(KEYS.wishlist, []);
    }
    if (!localStorage.getItem(KEYS.orders)) {
      writeJSON(KEYS.orders, []);
    }
  }

  ensureSeed();

  function getActiveCartOwnerKey() {
    return localStorage.getItem(KEYS.currentUser) || "guest";
  }

  function fileToDataURL(file) {
    return new Promise((resolve, reject) => {
      if (!file) return resolve("");
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("Could not read image file."));
      reader.readAsDataURL(file);
    });
  }

  function formatPrice(amount) {
    const num = Number(amount) || 0;
    return `$${num.toFixed(num % 1 === 0 ? 0 : 2)}`;
  }

  window.MarionStore = {
    KEYS,
    FREE_SHIPPING_THRESHOLD: 149,
    SHIPPING_FEE: 10,
    DEFAULT_FALLBACK_IMAGE: "./public/image/hero.avif",
    fileToDataURL,
    formatPrice,

    /* ===== PRODUCTS & CATEGORIES ===== */
    getActiveProducts() {
      return readJSON(KEYS.products, []);
    },
    getProductsByCategory(category) {
      if (!category || category.toLowerCase() === "all") {
        return this.getActiveProducts();
      }
      const target = category.toLowerCase();
      return this.getActiveProducts().filter(
        (p) => (p.proCategory || "").toLowerCase() === target
      );
    },
    getProductById(id) {
      return this.getActiveProducts().find((p) => p.id === id) || null;
    },
    getCategories() {
      return readJSON(KEYS.categories, []);
    },

    /* ===== AUTH & USERS ===== */
    getUsers() {
      return readJSON(KEYS.users, []);
    },
    getCurrentUser() {
      const id = localStorage.getItem(KEYS.currentUser);
      if (!id) return null;
      const user = this.getUsers().find((u) => u.id === id) || null;
      if (!user) localStorage.removeItem(KEYS.currentUser);
      return user;
    },
    mergeGuestCartInto(userId) {
      const carts = readJSON(KEYS.carts, {});
      const guestCart = carts.guest || [];
      if (!guestCart.length) return;
      const userCart = carts[userId] || [];
      guestCart.forEach((gItem) => {
        const match = userCart.find(
          (uItem) =>
            uItem.productId === gItem.productId &&
            (uItem.size || "M") === (gItem.size || "M")
        );
        if (match) {
          match.quantity += gItem.quantity;
        } else {
          userCart.push({ ...gItem });
        }
      });
      carts[userId] = userCart;
      carts.guest = [];
      writeJSON(KEYS.carts, carts);
    },
    signup({ username, email, phone, password, image }) {
      const cleanEmail = (email || "").trim().toLowerCase();
      const users = this.getUsers();
      if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
        return { error: "An account with this email already exists." };
      }
      const newUser = {
        id: generateId("user"),
        username: (username || "").trim(),
        email: cleanEmail,
        phone: (phone || "").trim(),
        password,
        city: "",
        address: "",
        image: image || "",
      };
      users.push(newUser);
      writeJSON(KEYS.users, users);
      this.mergeGuestCartInto(newUser.id);
      localStorage.setItem(KEYS.currentUser, newUser.id);
      return { user: newUser };
    },
    login(email, password) {
      const cleanEmail = (email || "").trim().toLowerCase();
      const user = this.getUsers().find((u) => u.email.toLowerCase() === cleanEmail);
      if (!user) return { error: "No account found with that email." };
      if (user.password !== password) {
        return { error: "Incorrect password. Please try again." };
      }
      this.mergeGuestCartInto(user.id);
      localStorage.setItem(KEYS.currentUser, user.id);
      return { user };
    },
    logout() {
      localStorage.removeItem(KEYS.currentUser);
    },
    updateProfile(userId, updates) {
      const users = this.getUsers();
      const idx = users.findIndex((u) => u.id === userId);
      if (idx === -1) return { error: "User not found." };
      if (updates.email) {
        const cleanEmail = updates.email.trim().toLowerCase();
        const taken = users.some(
          (u) => u.id !== userId && u.email.toLowerCase() === cleanEmail
        );
        if (taken) {
          return { error: "That email is already used by another account." };
        }
        updates.email = cleanEmail;
      }
      users[idx] = { ...users[idx], ...updates };
      writeJSON(KEYS.users, users);
      return { user: users[idx] };
    },

    /* ===== CART ===== */
    getCartItems() {
      const owner = getActiveCartOwnerKey();
      const carts = readJSON(KEYS.carts, {});
      return (carts[owner] || [])
        .map((item) => {
          const product = this.getProductById(item.productId);
          return product ? { ...item, product } : null;
        })
        .filter(Boolean);
    },
    getCartCount() {
      return this.getCartItems().reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
    },
    addToCart(productId, quantity = 1, size = "M") {
      const product = this.getProductById(productId);
      if (!product) return { error: "Product is no longer available." };
      const owner = getActiveCartOwnerKey();
      const carts = readJSON(KEYS.carts, {});
      const list = carts[owner] || [];
      const qty = Math.max(1, parseInt(quantity, 10) || 1);
      const existing = list.find(
        (item) => item.productId === productId && (item.size || "M") === size
      );
      if (existing) {
        existing.quantity += qty;
      } else {
        list.push({
          id: generateId("cart"),
          productId,
          size,
          quantity: qty,
        });
      }
      carts[owner] = list;
      writeJSON(KEYS.carts, carts);
      return { count: this.getCartCount(), product };
    },
    updateCartQuantity(cartId, delta) {
      const owner = getActiveCartOwnerKey();
      const carts = readJSON(KEYS.carts, {});
      const list = carts[owner] || [];
      const item = list.find((entry) => entry.id === cartId);
      if (!item) return;
      item.quantity += delta;
      if (item.quantity <= 0) {
        carts[owner] = list.filter((entry) => entry.id !== cartId);
      } else {
        carts[owner] = list;
      }
      writeJSON(KEYS.carts, carts);
    },
    removeFromCart(cartId) {
      const owner = getActiveCartOwnerKey();
      const carts = readJSON(KEYS.carts, {});
      carts[owner] = (carts[owner] || []).filter((entry) => entry.id !== cartId);
      writeJSON(KEYS.carts, carts);
    },
    clearCart() {
      const owner = getActiveCartOwnerKey();
      const carts = readJSON(KEYS.carts, {});
      carts[owner] = [];
      writeJSON(KEYS.carts, carts);
    },
    getCartTotals() {
      const items = this.getCartItems();
      const subtotal = items.reduce(
        (sum, item) => sum + Number(item.product.proPrice) * item.quantity,
        0
      );
      const shipping =
        items.length === 0 || subtotal >= this.FREE_SHIPPING_THRESHOLD
          ? 0
          : this.SHIPPING_FEE;
      return {
        subtotal,
        shipping,
        total: subtotal + shipping,
        itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      };
    },

    /* ===== WISHLIST ===== */
    getWishlist() {
      return readJSON(KEYS.wishlist, []);
    },
    isWishlisted(productId) {
      return this.getWishlist().includes(productId);
    },
    toggleWishlist(productId) {
      const list = this.getWishlist();
      const idx = list.indexOf(productId);
      let added = false;
      if (idx === -1) {
        list.push(productId);
        added = true;
      } else {
        list.splice(idx, 1);
      }
      writeJSON(KEYS.wishlist, list);
      return { added, count: list.length };
    },

    /* ===== ORDERS (Demo Checkout) ===== */
    getOrders() {
      return readJSON(KEYS.orders, []);
    },
    placeOrder() {
      const items = this.getCartItems();
      if (!items.length) return { error: "Your cart is empty." };
      const totals = this.getCartTotals();
      const user = this.getCurrentUser();
      const order = {
        id: `MRN-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        customer: user ? user.username : "Guest Shopper",
        email: user ? user.email : "guest@local",
        items: items.map((i) => ({
          productId: i.productId,
          proName: i.product.proName,
          size: i.size || "M",
          quantity: i.quantity,
          price: i.product.proPrice,
          image: i.product.image,
        })),
        subtotal: totals.subtotal,
        shipping: totals.shipping,
        total: totals.total,
        status: "Confirmed",
      };
      const orders = this.getOrders();
      orders.unshift(order);
      writeJSON(KEYS.orders, orders);
      this.clearCart();
      return { order };
    },
  };
})();

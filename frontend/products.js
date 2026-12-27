const state = {
  products: [],
  cart: {},
  category: "All Products",
  search: "",
  maxPrice: 20000,
  sort: "popular",
};

const CATEGORY_LIST = [
  "All Products",
  "Food & Drinks",
  "Stationery",
  "Personal Care",
  "Electronics",
  "Other Products",
];

/* Crisp SVG illustrations matching screenshot style */
const PRODUCT_SVGS = {
  "Drinking Water": `
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="48" y="14" width="24" height="12" rx="4" fill="#0284c7"/>
      <rect x="44" y="24" width="32" height="10" rx="3" fill="#38bdf8"/>
      <path d="M40 38 Q36 44 36 56 V96 Q36 104 44 104 H76 Q84 104 84 96 V56 Q84 44 80 38 Z" fill="#bae6fd" stroke="#38bdf8" stroke-width="3"/>
      <rect x="38" y="58" width="44" height="24" fill="#0ea5e9"/>
      <rect x="44" y="64" width="32" height="4" rx="2" fill="#ffffff"/>
      <rect x="48" y="72" width="24" height="3" rx="1.5" fill="#bae6fd"/>
    </svg>`,
  "Instant Noodles": `
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M26 34 L94 34 L90 98 Q90 104 84 104 H36 Q30 104 30 98 Z" fill="#f97316" stroke="#ea580c" stroke-width="3"/>
      <path d="M28 34 L92 34 L90 46 L30 46 Z" fill="#facc15"/>
      <circle cx="60" cy="72" r="18" fill="#fef08a" stroke="#f59e0b" stroke-width="3"/>
      <path d="M48 72 Q60 62 72 72 Q60 82 48 72" fill="#ea580c"/>
    </svg>`,
  "Notebook": `
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="34" y="22" width="52" height="76" rx="6" fill="#b45309" stroke="#92400e" stroke-width="3"/>
      <rect x="42" y="22" width="8" height="76" fill="#92400e"/>
      <rect x="58" y="42" width="20" height="10" rx="2" fill="#fef3c7"/>
      <rect x="58" y="58" width="16" height="3" rx="1.5" fill="#fde68a"/>
    </svg>`,
  "Pen (Blue)": `
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(35 60 60)">
        <rect x="54" y="20" width="12" height="70" rx="4" fill="#0284c7"/>
        <polygon points="54,90 66,90 60,106" fill="#38bdf8"/>
        <rect x="54" y="26" width="12" height="14" fill="#0369a1"/>
      </g>
      <g transform="rotate(28 60 60)">
        <rect x="68" y="24" width="10" height="66" rx="4" fill="#0ea5e9"/>
        <polygon points="68,90 78,90 73,104" fill="#7dd3fc"/>
      </g>
    </svg>`,
  "Pocket Tissue": `
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="46" width="80" height="44" rx="8" fill="#38bdf8" stroke="#0284c7" stroke-width="3"/>
      <path d="M44 46 Q50 22 62 28 Q72 32 76 46 Z" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>
      <circle cx="60" cy="68" r="10" fill="#e0f2fe"/>
    </svg>`,
  "Headphones": `
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M28 70 V56 Q28 24 60 24 Q92 24 92 56 V70" fill="none" stroke="#1e293b" stroke-width="8" stroke-linecap="round"/>
      <rect x="18" y="62" width="18" height="34" rx="8" fill="#334155" stroke="#0f172a" stroke-width="2"/>
      <rect x="84" y="62" width="18" height="34" rx="8" fill="#334155" stroke="#0f172a" stroke-width="2"/>
    </svg>`,
};

const FALLBACK_SVG = `
  <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="24" y="24" width="72" height="72" rx="16" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="3"/>
    <circle cx="60" cy="60" r="18" fill="#38bdf8"/>
  </svg>`;

const $ = (sel) => document.querySelector(sel);
const money = (n) => Number(n).toLocaleString("en-US") + " MMK";

function toast(msg, type = "") {
  const el = $("#toast");
  el.textContent = msg;
  el.className = "toast show " + type;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => (el.className = "toast"), 2400);
}

function productImageHtml(p) {
  if (p.image_url) {
    return `<img src="${p.image_url}" alt="${p.name}" loading="lazy">`;
  }
  return PRODUCT_SVGS[p.name] || FALLBACK_SVG;
}
/* ---------- Cart Persistence ---------- */
function loadCart() {
  try {
    state.cart = JSON.parse(localStorage.getItem("campus_cart") || "{}");
  } catch {
    state.cart = {};
  }
}

function saveCart() {
  localStorage.setItem("campus_cart", JSON.stringify(state.cart));
}

function cartCount() {
  return Object.values(state.cart).reduce((a, b) => a + b, 0);
}

function cartTotal() {
  return Object.entries(state.cart).reduce((sum, [id, qty]) => {
    const p = state.products.find((x) => x.id == id);
    return sum + (p ? Number(p.price) * qty : 0);
  }, 0);
}

function qtyControl(id, qty) {
  return `
    <div class="qty-ctrl">
      <button type="button" data-dec="${id}" aria-label="Decrease">−</button>
      <span>${qty}</span>
      <button type="button" data-inc="${id}" aria-label="Increase">+</button>
    </div>`;
}

/* ---------- Filtering & Sorting ---------- */
function filteredProducts() {
  const q = state.search.trim().toLowerCase();

  let list = state.products.filter((p) => {
    if (state.category !== "All Products" && p.category !== state.category) {
      return false;
    }
    if (Number(p.price) > Number(state.maxPrice)) return false;
    if (
      q &&
      !(
        p.name.toLowerCase().includes(q) ||
        (p.description || "").toLowerCase().includes(q) ||
        (p.category || "").toLowerCase().includes(q)
      )
    ) {
      return false;
    }
    return true;
  });

  if (state.sort === "price-asc") {
    list.sort((a, b) => Number(a.price) - Number(b.price));
  } else if (state.sort === "price-desc") {
    list.sort((a, b) => Number(b.price) - Number(a.price));
  } else if (state.sort === "name") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  } else {
    list.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
  }

  return list;
}

/* ---------- Render ---------- */
function renderCategoryControls() {
  const desktopHtml = CATEGORY_LIST.map((cat) => {
    const active = state.category === cat ? "active" : "";
    return `<button type="button" class="cat-btn ${active}" data-cat="${cat}">${cat}</button>`;
  }).join("");

  const mobileHtml = CATEGORY_LIST.map((cat) => {
    const active = state.category === cat ? "active" : "";
    return `<button type="button" class="chip ${active}" data-cat="${cat}">${cat}</button>`;
  }).join("");

  $("#desktopCats").innerHTML = desktopHtml;
  $("#mobileCats").innerHTML = mobileHtml;
}

function renderProducts() {
  const list = filteredProducts();

  const countLabel =
    state.category === "All Products"
      ? `All Products (${list.length})`
      : `${state.category} (${list.length})`;

  $("#productsCount").textContent = countLabel;

  const grid = $("#productGrid");
  if (!list.length) {
    grid.innerHTML = 
      `<div class="empty-state" style="grid-column: 1 / -1;">
        <span class="big">🔍</span>
        <p>No products match your filters.</p>
      </div>`;
    return;
  }

  grid.innerHTML = list
    .map((p) => {
      const qty = state.cart[p.id] || 0;
      let actionHtml;

      if (!p.is_available) {
        actionHtml = `<span class="soldout-tag">Sold Out</span>`;
      } else if (qty > 0) {
        actionHtml = qtyControl(p.id, qty);
      } else {
        actionHtml = `<button type="button" class="btn-add-circle" data-add="${p.id}" aria-label="Add ${p.name}">+</button>`;
      }

      return `
        <article class="product-card">
          <div class="product-img">${productImageHtml(p)}</div>
          <h3 class="product-name">${p.name}</h3>
          <p class="product-desc">${p.description || ""}</p>
          <div class="product-bottom">
            <span class="product-price">${money(p.price)}</span>
            ${actionHtml}
          </div>
        </article>`;
    })
    .join("");
}

function renderCart() {
  const count = cartCount();
  $("#cartCount").textContent = count;
  $("#fabCartCount").textContent = count;

  const itemsEl = $("#cartItems");
  const entries = Object.entries(state.cart);
  if (!entries.length) {
    itemsEl.innerHTML = 
      `<div class="empty-cart">
        <span class="big">🛒</span>
        Your cart is empty.
      </div>`;
  } else {
    itemsEl.innerHTML = entries
      .map(([id, qty]) => {
        const p = state.products.find((x) => x.id == id);
        if (!p) return "";
        return 
          `<div class="cart-item">
            <div class="cart-item-img">${productImageHtml(p)}</div>
            <div class="cart-item-info">
              <div class="cart-item-name">${p.name}</div>;
              <div class="cart-item-price">${money(p.price)} × ${qty}</div>
            </div>
            ${qtyControl(p.id, qty)}
          </div>`;
      })
      .join("");
  }

  $("#cartTotal").textContent = money(cartTotal());
}

function renderAll() {
  renderCategoryControls();
  renderProducts();
  renderCart();
}

/* ---------- Cart Actions ---------- */
function addToCart(id) {
  state.cart[id] = (state.cart[id] || 0) + 1;
  saveCart();
  renderAll();
}

function decFromCart(id) {
  if (!state.cart[id]) return;
  state.cart[id]--;
  if (state.cart[id] <= 0) delete state.cart[id];
  saveCart();
  renderAll();
}

/* ---------- Drawer / Modal Controls ---------- */
function openCart() {
  $("#cartSheet").classList.add("open");
  $("#overlay").classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  $("#cartSheet").classList.remove("open");
  $("#overlay").classList.remove("show");
  document.body.style.overflow = "";
}

/* ---------- API Calls ---------- */
async function fetchProducts() {
  try {
    const res = await fetch("/api/products");
    if (!res.ok) throw new Error("Failed to load products");
    state.products = await res.json();
    renderAll();
  } catch (err) {
    console.error(err);
    $("#productGrid").innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <span class="big">⚠️</span>
        <p>Unable to connect to the server.</p>
      </div>
    `;
  }
}

async function submitOrder(payload) {
  const res = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to place order.");
  return data;
}

/* ---------- Event Listeners ---------- */
document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  if (addBtn) {
    addToCart(addBtn.dataset.add);
    return;
  }

  const incBtn = e.target.closest("[data-inc]");
  if (incBtn) {
    addToCart(incBtn.dataset.inc);
    return;
  }

  const decBtn = e.target.closest("[data-dec]");
  if (decBtn) {
    decFromCart(decBtn.dataset.dec);
    return;
  }

  const catBtn = e.target.closest("[data-cat]");
  if (catBtn) {
    state.category = catBtn.dataset.cat;
    renderCategoryControls();
    renderProducts();
  }
});

$("#searchInput").addEventListener("input", (e) => {
  state.search = e.target.value;
  renderProducts();
});

$("#searchBtn").addEventListener("click", () => {
  state.search = $("#searchInput").value;
  renderProducts();
});

function handleSortChange(val) {
  state.sort = val;
  $("#sortSelectDesktop").value = val;
  $("#sortSelectMobile").value = val;
  renderProducts();
}

$("#sortSelectDesktop").addEventListener("change", (e) => handleSortChange(e.target.value));
$("#sortSelectMobile").addEventListener("change", (e) => handleSortChange(e.target.value));

/* Price Range Sliders */
function updatePriceRange(val) {
  state.maxPrice = Number(val);
  const formatted = Number(val).toLocaleString("en-US") + " MMK";

  $("#desktopPriceRange").value = val;
  $("#mobilePriceRange").value = val;
  $("#desktopMaxLabel").textContent = formatted;
  $("#mobileMaxLabel").textContent = formatted;
  $("#desktopPriceCaption").textContent = `0 MMK — ${formatted}`;
  renderProducts();
}$("#desktopPriceRange").addEventListener("input", (e) => updatePriceRange(e.target.value));
$("#mobilePriceRange").addEventListener("input", (e) => updatePriceRange(e.target.value));

$("#priceToggleBtn").addEventListener("click", () => {
  $("#mobilePriceBox").classList.toggle("open");
});

/* Cart Drawer */
$("#cartBtn").addEventListener("click", openCart);
$("#fabCart").addEventListener("click", openCart);
$("#closeCartBtn").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);

/* Checkout */
$("#checkoutForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const items = Object.entries(state.cart).map(([id, qty]) => ({
    product_id: Number(id),
    quantity: qty,
  }));

  if (!items.length) {
    return toast("Your cart is empty.", "error");
  }

  const fd = new FormData(e.target);
  const payload = {
    customer_name: fd.get("customer_name") || "",
    phone: fd.get("phone") || "",
    location: fd.get("location") || "",
    note: fd.get("note") || "",
    items,
  };

  const btn = e.target.querySelector("button[type=submit]");
  btn.disabled = true;
  btn.textContent = "Placing Order...";

  try {
    await submitOrder(payload);
    state.cart = {};
    saveCart();
    renderAll();
    closeCart();
    e.target.reset();
    toast("Order placed successfully!", "success");
    setTimeout(() => (location.href = "orders.html"), 800);
  } catch (err) {
    toast(err.message, "error");
    btn.disabled = false;
    btn.textContent = "Place Order";
  }
});

/* Init */
loadCart();
fetchProducts();

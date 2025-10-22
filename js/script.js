
// js/script.js
// (محدث) رسم المنتجات + إدارة Add/Remove من الصفحة الرئيسية
let allproducts = document.querySelector(".artcart");

let artcart = [
  { id: 1, title: "Woman with Flower Crown Wall Art", nameOfOwner: "Alper Başıeğri", shipsFrom: "Türkiye", price: 4533, imageUrl: "images/download (5).jpeg" },
  { id: 2, title: "The girl of the ball dancing", nameOfOwner: "Tatiana Iliina", shipsFrom: "Canada", price: 1995, imageUrl: "images/Movement of Dance Seven - DarkirStorm.jpeg" },
  { id: 3, title: "Art Nouveau Girls", nameOfOwner: "Karenina Fabrizzi", shipsFrom: "Spain", price: 8019, imageUrl: "images/Playground.jpeg" },
  { id: 4, title: "I Always Take The Biggest Sundae", nameOfOwner: "Daniela Schweinsberg", shipsFrom: "Germany", price: 5653, imageUrl: "images/Modern City Skyline.jpeg" },
  { id: 5, title: "Idylle Painting", nameOfOwner: "Novi Lim", shipsFrom: "United States", price: 2870, imageUrl: "images/Miles' Moods.jpeg" },
  { id: 6, title: "Art Sea", nameOfOwner: "Gyobeom An", shipsFrom: "South Korea", price: 1800, imageUrl: "images/seaa.jpeg" },
  { id: 7, title: "Bird Panting", nameOfOwner: "Loui Jover", shipsFrom: "Australia", price: 3895, imageUrl: "images/bird.jpeg" },
  { id: 8, title: "Woman Series Painting", nameOfOwner: "Stefanie Kirby", shipsFrom: "Canada", price: 1349, imageUrl: "images/city woman.jpeg" },
  { id: 9, title: "Happy life look like", nameOfOwner: "Muriel Napoli", shipsFrom: "France", price: 4375, imageUrl: "images/girl flower.jpeg" },
  { id: 10, title: "Art restourant Panting", nameOfOwner: "Karenina Fabrizzi", shipsFrom: "Spain", price: 4000, imageUrl: "images/restornet.jpeg" },
  { id: 11, title: "Art Girls", nameOfOwner: "Stephane Villafane", shipsFrom: "France", price: 3280, imageUrl: "images/girl.jpeg" },
  { id: 12, title: "Art Thinking Girls", nameOfOwner: "Paresh Nrshing Frsa", shipsFrom: "United Kingdom", price: 2245, imageUrl: "images/lovely.jpeg" }
];

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (m) => ({"&": "&amp;","<": "&lt;",">": "&gt;",'"': "&quot;","'": "&#39;"}[m]));
}

// قراءة المفضلات والعربة من localStorage
function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites")) || [];
}
function getCart() {
  return JSON.parse(localStorage.getItem("productsInCart")) || [];
}

function isInFavorites(id) {
  return getFavorites().some(f => String(f.id) === String(id));
}
function isInCart(id) {
  return getCart().some(p => String(p.id) === String(id));
}

// رسم المنتجات في الصفحة الرئيسية
function drawItem() {
  if (!allproducts) return;
  const cart = getCart();
  const favorites = getFavorites();

  const cards = artcart.map(item => {
    const inCart = cart.some(p => p.id === item.id);
    const fav = favorites.some(f => String(f.id) === String(item.id));
    const heartClass = fav ? "fas" : "far";
    const heartColor = fav ? "#c52c2c" : "#bfa06f";

    return `
      <div class="col-md-4 mb-4">
        <div class="card h-100" style="height:500px">
          <img src="${item.imageUrl}" class="card-img-top w-100" alt="${escapeHtml(item.title)}">
          <div class="card-body text-center">
            <h5 class="card-title">${escapeHtml(item.title)}</h5>
            <div class="small m-2 card-owner"><b>Owner:</b> ${escapeHtml(item.nameOfOwner)}</div>
            <div class="small"><b>Ships from:</b> ${escapeHtml(item.shipsFrom)}</div>
            <p class="mt-2"><b>Price:</b> $${item.price.toLocaleString()}</p>
            <div class="hr-my-5"></div>

            <i class="fa fa-heart ${heartClass} favorite-icon"
               data-id="${item.id}"
               data-name="${escapeHtml(item.title)}"
               data-price="${item.price}"
               data-imageurl="${item.imageUrl}"
               style="cursor:pointer; color: ${heartColor}; font-size:1.4rem;"></i>

            <button class="btn ${inCart ? "btn-success" : "btn-outline-primary-custom"} mt-0 add-to-cart-btn"
                    data-id="${item.id}">
              <i class="fa fa-shopping-cart me-1"></i> ${inCart ? "Remove from Cart" : "Add To Cart"}
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  allproducts.innerHTML = `<div class="row">${cards}</div>`;

  bindProductButtons();
  bindFavoriteIcons();
}

// --- إدارة العربة والمفضلة ---
function toggleCartProductById(id, sourceBtn = null) {
  let cart = getCart();
  const idx = cart.findIndex(p => String(p.id) === String(id));

  if (idx === -1) {
    const item = artcart.find(a => a.id == id);
    if (!item) return;
    item.quantity = 1;
    cart.push(item);
  } else {
    cart.splice(idx, 1);
  }

  localStorage.setItem("productsInCart", JSON.stringify(cart));
  updateCartCount();
  refreshCartPreview();
  drawItem();
}

function bindProductButtons() {
  document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
    btn.removeEventListener("click", productButtonHandler);
    btn.addEventListener("click", productButtonHandler);
  });
}
function productButtonHandler(e) {
  const id = e.currentTarget.dataset.id;
  if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location = "login.html";
    return;
  }
  toggleCartProductById(id, e.currentTarget);
}

function bindFavoriteIcons() {
  document.querySelectorAll(".favorite-icon").forEach(icon => {
    icon.removeEventListener("click", favoriteIconHandler);
    icon.addEventListener("click", favoriteIconHandler);
  });
}
function favoriteIconHandler(e) {
  const icon = e.currentTarget;
  const id = icon.dataset.id;
  let favs = getFavorites();
  const idx = favs.findIndex(f => String(f.id) === String(id));
  if (idx === -1) {
    const name = icon.dataset.name || "";
    const price = parseFloat(icon.dataset.price) || 0;
    const image = icon.dataset.imageurl || "";
    favs.push({ id, name, price, image });
  } else {
    favs.splice(idx, 1);
  }
  localStorage.setItem("favorites", JSON.stringify(favs));
  drawItem();
}

// --- العداد والقائمة الصغيرة ---
function updateCartCount() {
  let cart = getCart();
  const badge = document.querySelector(".shopping_cart .badge");
  if (!badge) return;
  badge.style.display = cart.length > 0 ? "inline-block" : "none";
  badge.textContent = cart.length;
}

function refreshCartPreview() {
  const cart = getCart();
  const cartProductDiv = document.querySelector(".carts_products div");
  if (!cartProductDiv) return;

  if (cart.length === 0) {
    cartProductDiv.innerHTML = "<p class='text-center mb-0'>Cart is empty.</p>";
    return;
  }

  cartProductDiv.innerHTML = cart.map((item, index) => `
    <div class="cart-item border-bottom py-2 px-2 rounded d-flex align-items-center justify-content-between" data-index="${index}">
      <div style="flex:1">
        <div class="fw-semibold">${escapeHtml(item.title)}</div>
        <div class="text-muted small">Price: $${item.price.toLocaleString()}</div>
      </div>
      <div class="d-flex align-items-center gap-2 ms-3">
        <button class="cart-qty-btn btn btn-sm btn-outline-secondary" data-action="dec" data-index="${index}">−</button>
        <span class="fw-bold">${item.quantity}</span>
        <button class="cart-qty-btn btn btn-sm btn-outline-secondary" data-action="inc" data-index="${index}">+</button>
      </div>
    </div>
  `).join("");
}

// --- التفاعل مع القائمة الصغيرة ---
(function attachCartToggleAndDelegation() {
  let shoppingCartIcon = document.querySelector(".shopping_cart");
  let cartsProducts = document.querySelector(".carts_products");
  if (!shoppingCartIcon || !cartsProducts) return;

  updateCartCount();
  refreshCartPreview();

  shoppingCartIcon.addEventListener("click", function (e) {
    e.stopPropagation();
    const cart = getCart();
    if (cart.length === 0) return;
    cartsProducts.style.display = cartsProducts.style.display === "block" ? "none" : "block";
  });

  cartsProducts.addEventListener("click", function (e) {
    e.stopPropagation();
    const btn = e.target.closest(".cart-qty-btn");
    if (!btn) return;
    const action = btn.dataset.action;
    const index = parseInt(btn.dataset.index, 10);
    if (isNaN(index)) return;
    if (action === "dec") changeQuantity(index, -1);
    else if (action === "inc") changeQuantity(index, 1);
  });

  document.addEventListener("click", function (e) {
    if (cartsProducts && cartsProducts.style.display === "block" && !e.target.closest(".shopping_cart")) {
      cartsProducts.style.display = "none";
    }
  });
})();

function changeQuantity(index, delta) {
  let cart = getCart();
  if (!cart[index]) return;
  if (delta === -1 && cart[index].quantity === 1) {
    cart.splice(index, 1);
  } else {
    cart[index].quantity = (cart[index].quantity || 1) + delta;
    if (cart[index].quantity < 1) cart[index].quantity = 1;
  }
  localStorage.setItem("productsInCart", JSON.stringify(cart));
  refreshCartPreview();
  updateCartCount();
  drawItem();
}

// --- تهيئة أولية ---
document.addEventListener("DOMContentLoaded", () => {
  drawItem();
  updateCartCount();
  refreshCartPreview();
});

// ------------------------------
// 🔍 Live Search Functionality (نسخة ثابتة - 3 كروت في الصف)
// ------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.querySelector(".fo input[type='search']");
  const selectFilter = document.querySelector(".fo select");
  const productsContainer = document.querySelector(".artcart");

  if (!searchInput || !productsContainer) return;

  let allCards = [];

  // نخزن الكروت بعد تحميلها
  setTimeout(() => {
    allCards = Array.from(productsContainer.querySelectorAll(".card"));
  }, 500);

  searchInput.addEventListener("input", () => {
    const searchValue = searchInput.value.toLowerCase().trim();
    const searchBy = selectFilter?.value || "0";

    let matchCount = 0;

    allCards.forEach(card => {
      const title = card.querySelector(".card-title")?.textContent.toLowerCase() || "";
      const owner = card.querySelector(".card-owner")?.textContent.toLowerCase() || "";

      const match =
        (searchBy === "0" && title.includes(searchValue)) ||
        (searchBy === "1" && owner.includes(searchValue));

      card.parentElement.style.display = (match || searchValue === "") ? "" : "none";

      if (match) matchCount++;
    });

    // 🧾 رسالة "لا توجد نتائج"
    let noResultMsg = document.getElementById("no-results-msg");
    if (!noResultMsg) {
      noResultMsg = document.createElement("div");
      noResultMsg.id = "no-results-msg";
      noResultMsg.className = "text-center text-muted mt-4 fs-5";
      productsContainer.parentElement.appendChild(noResultMsg);
    }

    if (matchCount === 0 && searchValue !== "") {
      noResultMsg.style.display = "block";
      noResultMsg.textContent = "لا توجد نتائج مطابقة.";
    } else {
      noResultMsg.style.display = "none";
    }
  });
});


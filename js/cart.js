


// js/cart.js
document.addEventListener("DOMContentLoaded", () => {
  const cartKey = "productsInCart";
  const cartContainer = document.getElementById("cartProductsContainer");

  function getCart() {
    return JSON.parse(localStorage.getItem(cartKey)) || [];
  }

  // ✅ تحديث عدد المنتجات في أي صفحة
  function updateCartCount() {
    const cart = getCart();
    const badge = document.querySelector(".shopping_cart .badge");
    if (!badge) return;
    badge.style.display = cart.length > 0 ? "inline-block" : "none";
    badge.textContent = cart.length;
  }

  // ✅ حساب وعرض إجمالي السعر (Total Price)
  function getTotalPrice() {
    const cartItems = getCart();
    return cartItems.reduce((sum, item) => {
      const price = parseFloat(item.price) || 0;
      const quantity = item.quantity || 1;
      return sum + price * quantity;
    }, 0);
  }

  // ✅ دالة رسم منتجات العربة في صفحة cartproducts.html
  function drawCartProductsPage() {
    const cartItems = getCart();
    if (!cartContainer) return;

    if (cartItems.length === 0) {
      cartContainer.innerHTML = `
        <div class="text-center p-5">
          <h4>Your cart is empty 🛒</h4>
          <a href="index.html" class="btn btn-outline-primary-custom mt-3">Back to Shop</a>
        </div>`;
      updateCartCount();
      return;
    }

    const total = getTotalPrice();

  cartContainer.innerHTML = `
  <div class="row">
    ${cartItems.map((item, index) => `
      <div class="col-md-6 mb-3">
        <div class="cart-card d-flex align-items-center shadow-sm p-3 rounded">
          <img src="${item.imageUrl || item.image}" alt="${item.title}" class="cart-img rounded">
          <div class="cart-info flex-grow-1 ms-3">
            <h5>${item.title}</h5>
            <p class="text-muted mb-1">${item.nameOfOwner || ""}</p>
            <p class="fw-bold">Price: $${item.price}</p>

            <div class="d-flex align-items-center gap-2 mb-2">
              <button class="btn btn-outline-secondary cart-qty-btn btn-sm" data-action="dec" data-index="${index}">-</button>
              <span id="quantity-${index}" class="fw-bold">${item.quantity || 1}</span>
              <button class="btn btn-outline-secondary cart-qty-btn btn-sm" data-action="inc" data-index="${index}">+</button>
            </div>

            <div class="d-flex justify-content-between align-items-center">
              <button class="btn btn-success btn-sm remove-btn" data-index="${index}">
                <i class="bi bi-trash"></i> Remove From Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    `).join("")}
  </div>

  <!-- ✅ إجمالي السعر يظهر هنا في النص فقط -->
  <div class="text-center mt-4">
    
    <h4 class="fw-bold text-success">Total Price: $${total.toLocaleString()}</h4>
  </div>
`;
    // أزرار حذف المنتج
    cartContainer.querySelectorAll(".remove-btn").forEach(btn => {
      btn.addEventListener("click", e => {
        const idx = parseInt(e.currentTarget.dataset.index);
        removeFromCart(idx);
      });
    });

    // أزرار + و -
    cartContainer.querySelectorAll("[data-action]").forEach(btn => {
      btn.addEventListener("click", e => {
        const idx = parseInt(e.currentTarget.dataset.index);
        const action = e.currentTarget.dataset.action;
        updateQuantity(idx, action === "inc" ? 1 : -1);
      });
    });

    updateCartCount();
  }

  // ✅ تعديل الكمية
  function updateQuantity(index, change) {
    let cartItems = getCart();
    if (!cartItems[index]) return;

    if (change === -1 && cartItems[index].quantity === 1) {
      cartItems.splice(index, 1);
    } else {
      cartItems[index].quantity = (cartItems[index].quantity || 1) + change;
      if (cartItems[index].quantity < 1) cartItems[index].quantity = 1;
    }

    localStorage.setItem(cartKey, JSON.stringify(cartItems));
    drawCartProductsPage();
  }

  // ✅ حذف منتج
  function removeFromCart(index) {
    let cartItems = getCart();
    cartItems.splice(index, 1);
    localStorage.setItem(cartKey, JSON.stringify(cartItems));
    drawCartProductsPage();
  }

  // تشغيل أولي
  drawCartProductsPage();
  updateCartCount();

  // ✅ تحديث مستمر كل 1 ثانية (لو حصل تعديل من صفحة أخرى)
  setInterval(updateCartCount, 1000);
});

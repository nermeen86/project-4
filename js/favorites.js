
document.addEventListener("DOMContentLoaded", () => {
  const favoriteIcons = document.querySelectorAll(".favorite-icon");
  const favoritesContainer = document.getElementById("favorites-section");
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  function saveFavorites() {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }

  function isFavorite(id) {
    return favorites.some(fav => fav.id == id);
  }

  function updateIcon(icon, fav) {
    icon.classList.remove("fa-heart");
    icon.classList.remove("fas", "far");
    if (fav) {
      icon.classList.add("fas", "fa-heart");
      icon.style.color = "#c52c2c";
    } else {
      icon.classList.add("far", "fa-heart");
      icon.style.color = "#bfa06f";
    }
  }

  function drawFavoritesSection() {
    if (!favoritesContainer) return;

    if (favorites.length === 0) {
      favoritesContainer.innerHTML = "<p class='text-center fs-5'>No favorites added yet.</p>";
      return;
    }

    let html = `
      <hr>
      <h3 class="text-center mb-4">❤️ Favorites</h3>
      <div class="row">
        ${favorites.map((item, index) => `
          <div class="col-md-4 mb-4 ">
            <div class="favorite-card h-100 text-center shadow-sm">
              <img src="${item.image || item.imageUrl}" class="card-img-top" alt="${item.name}" style="height:220px; object-fit:cover;">
              <div class="card-body">
                <h5 class="card-title mb-1">${item.name}</h5>
                <p class="card-text text-muted mb-2">${item.description || item.owner || ""}</p>
                <button class="btn btn favorite-remove-btn" data-index="${index}">
                  <i class="fa fa-heart  fs-4"></i>
                </button>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    `;

    favoritesContainer.innerHTML = html;

    document.querySelectorAll(".favorite-remove-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const index = e.currentTarget.dataset.index;
        favorites.splice(index, 1);
        saveFavorites();
        drawFavoritesSection();
      });
    });
  }

  // ===== التعامل مع أيقونات القلب في صفحات المنتجات =====
  favoriteIcons.forEach(icon => {
    const productId = icon.dataset.id;
    updateIcon(icon, isFavorite(productId));

    icon.addEventListener("click", (e) => {
      // <-- هنا: تأكد من تسجيل الدخول -->
      if (localStorage.getItem("isLoggedIn") !== "true") {
        e.preventDefault();
        window.location.href = "login.html";
        return;
      }

      const id = icon.dataset.id;
      const name = icon.dataset.name;
      const price = parseFloat(icon.dataset.price);
      const image = icon.dataset.imageurl;

      const index = favorites.findIndex(f => f.id == id);
      if (index > -1) {
        favorites.splice(index, 1); // إزالة من المفضلة
        updateIcon(icon, false);
      } else {
        favorites.push({ id, name, price, image }); // إضافة للمفضلة
        updateIcon(icon, true);
      }

      saveFavorites();
      drawFavoritesSection(); // تحديث العرض
    });
  });

  drawFavoritesSection();
});

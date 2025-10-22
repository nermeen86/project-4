// user.js
document.addEventListener("DOMContentLoaded", () => {
  const userInfo = document.querySelector("#user_info");
  const userName = document.querySelector("#user");
  const links = document.querySelector("#links");
  const logoutBtn = document.querySelector("#logout");
  const cartIcon = document.querySelector(".shopping_cart");

  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const firstName = localStorage.getItem("firstName");

  // ✅ إخفاء عناصر معينة في صفحة تسجيل الدخول
  const currentPage = window.location.pathname.split("/").pop();

  // في صفحة login.html نخفي العربة والـ logout ونوقف الكود
  if (currentPage === "login.html") {
    if (cartIcon) cartIcon.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "none";
    return; // نوقف الكود هنا فقط في login.html
  }

  // في صفحة index.html نخفي العربة والـ logout مبدئيًا (لكن من غير return)
  if (currentPage === "index.html") {
    if (cartIcon) cartIcon.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "none";
    // لاحظ: مفيش return هنا علشان الكود اللي بعده يشتغل لو المستخدم داخل
  }

  // ✅ عرض أو إخفاء العناصر حسب حالة الدخول
  if (isLoggedIn === "true" && firstName) {
    if (userInfo) userInfo.style.display = "flex";
    if (links) links.classList.add("hidden");

    if (userName) {
      userName.textContent = `Hello, ${firstName}`;
    }

    // ✅ إظهار العربة و زر الخروج بعد تسجيل الدخول
    if (cartIcon) cartIcon.style.display = "inline-block";
    if (logoutBtn) logoutBtn.style.display = "inline-block";
  } else {
    if (userInfo) userInfo.style.display = "none";
    if (links) links.classList.remove("hidden");

    if (cartIcon) cartIcon.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "none";
  }

  // ✅ زر تسجيل الخروج
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.setItem("isLoggedIn", "false");
      localStorage.removeItem("firstName");
      localStorage.removeItem("productsInCart");

      if (userInfo) userInfo.classList.add("hidden");
      if (links) links.classList.remove("hidden");
      if (cartIcon) cartIcon.style.display = "none";
      if (logoutBtn) logoutBtn.style.display = "none";

      // ✅ إعادة التوجيه
      window.location = "index.html";
    });
  }
});

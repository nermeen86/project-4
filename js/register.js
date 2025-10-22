// js/register.js
// تخزين بيانات التسجيل في localStorage (Email, Password, firstName, lastName)
document.addEventListener("DOMContentLoaded", function () {
  const currentPage = window.location.pathname.split("/").pop();

  if (["login.html", "register.html"].includes(currentPage)) {
    const cartIcon = document.querySelector(".shopping_cart");
    const logoutBtn = document.querySelector("#logout");
    if (cartIcon) cartIcon.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "none";
    return;
  }
});

let firstName = document.querySelector("#firstName");
let lastName = document.querySelector("#lastName");
let email = document.querySelector("#Email");
let password = document.querySelector("#Password");
let registerBtn =
  document.querySelector("#register_btn") ||
  document.querySelector("button[type='submit']");

if (registerBtn) {
  registerBtn.addEventListener("click", function (e) {
    e.preventDefault();

    if (!firstName || !lastName || !email || !password) return;

    if (
      firstName.value.trim() === "" ||
      lastName.value.trim() === "" ||
      email.value.trim() === "" ||
      password.value === ""
    ) {
      alert("Please fill in all fields.");
      return;
    }

    // نحذف أي جلسة دخول سابقة
    localStorage.removeItem("isLoggedIn");

    // حفظ بيانات المستخدم (ملاحظة: هذه طريقة مبسطة)
    localStorage.setItem("firstName", firstName.value.trim());
    localStorage.setItem("lastName", lastName.value.trim());
    localStorage.setItem("Email", email.value.trim());
    localStorage.setItem("Password", password.value);

    alert("Account created successfully!");

    // توجيه لصفحة الدخول
    window.location.href = "login.html";
  });
}


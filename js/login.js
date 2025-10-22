let emailInput = document.querySelector("#Email");
let passwordInput = document.querySelector("#Password");
let loginBtn = document.querySelector("#login");

if (loginBtn) {
  loginBtn.addEventListener("click", function (e) {
    e.preventDefault();

    if (!emailInput || !passwordInput) return;

    if (emailInput.value.trim() === "" || passwordInput.value === "") {
      // alert("Please fill in all fields.");
      return;
    }

    // قراءة بيانات الحساب المسجلة سابقًا
    let storedEmail = localStorage.getItem("Email");
    let storedPassword = localStorage.getItem("Password");
    let storedFirstName = localStorage.getItem("firstName") || "";

    if (
      storedEmail &&
      storedPassword &&
      storedEmail.trim() === emailInput.value.trim() &&
      storedPassword === passwordInput.value
    ) {
      // إعداد علامة الجلسة
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("loggedInUser", storedEmail);

      if (storedFirstName)
        localStorage.setItem("firstName", storedFirstName);

      // alert("Login successful!");

      // إعادة التوجيه
      window.location.href = "index.html";
    } else {
      // alert("Email or password is incorrect.");
    }
  });
}

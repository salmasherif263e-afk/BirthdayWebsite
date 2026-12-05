const CORRECT_PASSWORD = "salomty";

const form = document.getElementById("login-form");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("error-message");
const successToast = document.getElementById("success-toast");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const enteredPassword = passwordInput.value.trim();

  if (enteredPassword.toLowerCase() !== CORRECT_PASSWORD) {
    errorMessage.textContent = "😡اكتب الباسورد صح";
    passwordInput.setAttribute("aria-invalid", "true");
    passwordInput.focus();
    passwordInput.select();
    return;
  }

  errorMessage.textContent = "";
  passwordInput.removeAttribute("aria-invalid");
  sessionStorage.setItem("birthdaySiteUnlocked", "true");

  successToast.classList.add("show");
  window.setTimeout(() => {
    window.location.href = "home.html";
  }, 1500);
});

passwordInput.addEventListener("input", () => {
  errorMessage.textContent = "";
  passwordInput.removeAttribute("aria-invalid");
});

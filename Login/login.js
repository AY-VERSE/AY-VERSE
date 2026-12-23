const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("toggle-password");
const errorMessage = document.getElementById("error-message");

togglePasswordBtn.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  togglePasswordBtn.textContent = isPassword ? "Hide" : "Show";
});

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorMessage.textContent = "";

  const enteredUser = usernameInput.value.trim();
  const enteredPass = passwordInput.value;

  if (!enteredUser || !enteredPass) {
    errorMessage.textContent = "Please enter both username and password.";
    return;
  }

  try {
    const response = await fetch("https://ay-verse-api.onrender.com", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: enteredUser,
        password: enteredPass
      })
    });

    const data = await response.json();

    if (response.ok && data.ok) {
      window.location.href = "ayverse/ayverse.html";
    } else {
      errorMessage.textContent =
        data.message || "Invalid username or password. Please try again.";
    }
  } catch {
    errorMessage.textContent =
      "Unable to connect to local server. Make sure Node.js is running on port 5500.";
  }
});
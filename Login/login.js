const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("toggle-password");
const errorMessage = document.getElementById("error-message");

const VALID_USERS = [
    {username: "Aung Lin Oo", password: "Ay01021998"},
    {username: "Yu Myat Thwe", password: "Ay26111998"}
];

togglePasswordBtn.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    togglePasswordBtn.textContent = isPassword ? "Hide" : "Show";
});

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    errorMessage.textContent = "";

    const enteredUser = usernameInput.value.trim();
    const enteredPass = passwordInput.value;

     if (!enteredUser || !enteredPass) {
        errorMessage.textContent = "Please enter both username and password.";
        return;
    }

    const isMatched = VALID_USERS.some(
        (user) => user.username === enteredUser && user.password === enteredPass
    );

    if(isMatched) {
        window.location.href="ayverse/ayverse.html";
    } else {
        errorMessage.textContent = "Invalid username or password. Please try again.";
    }
});


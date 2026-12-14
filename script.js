let passwordInput = document.getElementById("password");
let toggleBtn = document.getElementById("togglePass");
let loginForm = document.getElementById("loginForm");
let message = document.getElementById("message");

toggleBtn.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleBtn.innerText = "Hide";
    } else {
        passwordInput.type = "password";
        toggleBtn.innerText = "Show";
    }
});

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    message.innerText = "Form submitted!";
});

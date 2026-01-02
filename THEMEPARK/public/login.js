document.addEventListener("DOMContentLoaded", () => {
  const loginBox = document.getElementById("login-box");
  const registerBox = document.getElementById("register-box");
  document.getElementById("show-register").addEventListener("click", () => {
    loginBox.style.display = "none";
    registerBox.style.display = "block";
  });
  document.getElementById("show-login").addEventListener("click", () => {
    registerBox.style.display = "none";
    loginBox.style.display = "block";
  });
  // xu ly login
  const loginForm = document.getElementById("login-form");
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      document.getElementById("login-message").textContent = data.message;
      if (data.success) {
        window.location.href = "/index.html";
      }
    } catch (err) {
      document.getElementById("login-message").textContent =
        "Server not respond";
    }
  });
  // xuly register
  const registerForm = document.getElementById("register-form");
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const regUsername = document.getElementById("reg-username").value.trim();
    const regPassword = document.getElementById("reg-password").value.trim();
    const reEnter = document.getElementById("reg-enter").value.trim();
    try {
      const response = await fetch("http://localhost:3000/registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ regUsername, regPassword, reEnter }),
      });
      const data = await response.json();
      document.getElementById("reg-message").textContent = data.message;
      if (data.success) {
        setTimeout(() => {
          document.getElementById("show-login").click();
        }, 1000);
      }
    } catch (err) {
      document.getElementById("reg-message").textContent =
        "Server not response";
    }
  });
});

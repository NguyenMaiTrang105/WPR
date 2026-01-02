async function submitMovie() {
  const movie = document.getElementById("movie").value;
  const year = document.getElementById("year").value;
  const song = document.getElementById("song").value;
  const rating = document.getElementById("rating").value;
  const response = await fetch("http://localhost:3000/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ movie, year, song, rating }),
  });
  const data = await response.text();
  const result = document.getElementById("result");
  result.innerHTML = `<strong>Server: </strong> ${data}`;
}
document.getElementById("moviesubmit").addEventListener("click", submitMovie);
document.getElementById("register-btn").addEventListener("click", register);
async function register() {
  const username = document.getElementById("username-res").value;
  const password = document.getElementById("password-res").value;
  const repass = document.getElementById("re-res").value;
  try {
    const response = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, repass }),
    });
    const data = await response.text();
    if (data.includes("successfully")) {
      document.getElementById("register-form").style.display = "none";
      document.getElementById("login-form").style.display = "block";
      document.getElementById("result").innerHTML =
        "Registration successful! Please login.";
    } else {
      document.getElementById("result").innerHTML = data; // hiển thị lỗi
    }
  } catch (err) {
    console.error(err);
    document.getElementById("result").innerHTML = "Error connecting to server";
  }
}

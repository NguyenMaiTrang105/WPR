const express = require("express");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const { error } = require("console");
const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
function loadUser() {
  const userPath = path.join(__dirname, "users.json");
  const data = fs.readFileSync(userPath, "utf8");
  return JSON.parse(data);
}
const SECRETE_KEY = "my-secret-password";
const key = crypto
  .createHash("sha256")
  .update(SECRETE_KEY)
  .digest()
  .subarray(0, 16);
const algorithm = "aes-128-ecb";
//encrypt algorithm
function encrypt(text) {
  const cipher = crypto.createCipheriv(algorithm, key, null);
  let encrypted = cipher.update(text, "utf8", "base64");
  encrypted += cipher.final("base64");
  return encrypted;
}
function decrypt(encryptText) {
  const decipher = crypto.createDecipheriv(algorithm, key, null);
  let decrypted = decipher.update(encryptText, "base64", "utf8");
  decrypted += decipher.final("utf8");
  return decrypted;
}
app.use((req, res, next) => {
  if (req.cookies) {
    for (let name in req.cookies) {
      try {
        req.cookies[name] = decrypt(req.cookies[name]);
      } catch (err) {}
    }
  }
  const originalCookie = res.cookie.bind(res);
  res.cookie = (name, value, options) => {
    const encryptedValue = encrypt(value.toString());
    return originalCookie(name, encryptedValue, options);
  };
  next();
});
app.get("/login", (req, res) => {
  res.render("login", { error: null });
});
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.render("login", { error: "Please enter username and password" });
  }
  const users = loadUser();
  const user = users.find((u) => u.username === username);
  if (!user) {
    return res.render("login", { error: "Can not find user" });
  }
  if (user.password !== password) {
    return res.render("login", { error: "Password does not match" });
  }
  res.cookie("user", user.id.toString(), { httpOnly: true, maxAge: 6000 });
  res.redirect("/profile");
});
app.get("/profile", (req, res) => {
  const userId = req.cookies.user;
  if (!userId) {
    return res.redirect("/login");
  }
  const users = loadUser();
  const user = users.find((u) => u.id.toString() === userId);
  if (!user) return res.redirect("/login");
  res.render("profile", { user });
});
app.listen(3000, () => {
  console.log(` Server đang chạy tại: http://localhost:${3000}/login`);
});

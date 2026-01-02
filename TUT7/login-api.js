/* const express = require("express");
const cookieParser = require("cookie-parser");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const app = express();

// Middleware cơ bản
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ===================
// 🔐 Mã hóa / Giải mã cookie
// ===================
const SECRET_KEY = "my_secret_key_123";
const ALGORITHM = "aes-256-ctr";
const IV = Buffer.from("1234567890123456"); // IV phải 16 bytes

function encrypt(text) {
  const key = crypto.createHash("sha256").update(SECRET_KEY).digest();
  const cipher = crypto.createCipheriv(ALGORITHM, key, IV);
  const encrypted = Buffer.concat([
    cipher.update(text, "utf8"),
    cipher.final(),
  ]);
  return encrypted.toString("hex");
}

function decrypt(encryptedText) {
  try {
    const key = crypto.createHash("sha256").update(SECRET_KEY).digest();
    const decipher = crypto.createDecipheriv(ALGORITHM, key, IV);
    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(encryptedText, "hex")),
      decipher.final(),
    ]);
    return decrypted.toString("utf8");
  } catch {
    return encryptedText; // Nếu lỗi thì trả về nguyên giá trị
  }
}

// ===================
// 📂 Đọc file users.json
// ===================
function loadUsers() {
  try {
    const data = fs.readFileSync(path.join(__dirname, "users.json"), "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading users.json:", error);
    return [];
  }
}

// ===================
// 🍪 Middleware: mã hóa cookie khi gửi, giải mã khi đọc
// ===================
app.use((req, res, next) => {
  if (req.cookies) {
    for (const key in req.cookies) {
      try {
        req.cookies[key] = decrypt(req.cookies[key]);
      } catch {}
    }
  }

  const originalCookie = res.cookie.bind(res);
  res.cookie = (name, value, options) => {
    const encryptedValue = encrypt(value.toString());
    return originalCookie(name, encryptedValue, options);
  };

  next();
});

// ===================
// 🧑‍💻 Routes
// ===================

// Trang login
app.get("/login", (req, res) => {
  res.render("login", { error: null });
});

// Xử lý login
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const users = loadUsers();
  const user = users.find((u) => u.username === username);

  if (!user) {
    return res.render("login", { error: "❌ User not found." });
  }
  if (user.password !== password) {
    return res.render("login", { error: "⚠️ Incorrect password." });
  }

  res.cookie("user", user.id, { httpOnly: true });
  res.redirect("/profile");
});

// Trang profile
app.get("/profile", (req, res) => {
  if (!req.cookies.user) {
    return res.redirect("/login");
  }

  const users = loadUsers();
  const user = users.find((u) => u.id == req.cookies.user);

  if (!user) {
    return res.redirect("/login");
  }

  res.render("profile", { user });
});

// Khởi động server
app.listen(3000, () =>
  console.log("🚀 Server running at http://localhost:3000")
);
 **/
"use strict";
const cors = require("cors");

const express = require("express");
const app = express();
app.use(cors());
const fs = require("fs");
const path = require("path");

const PORT = 3000;
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
const filePath = path.join(__dirname, "users.json");
function getUser() {
  const data = fs.readFileSync(filePath, "utf8");
  return JSON.parse(data);
}
app.post("/login", (req, res) => {
  const { user, password } = req.body;
  if (!user || !password) {
    return res.status(400).send("Missing user or password");
  }
  const users = getUser();
  const foundUser = users.find(
    (u) => u.user === user && u.password === password
  );
  if (foundUser) {
    res.send("Login successful.");
  } else {
    res.send("Invalid username or password");
  }
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/login`);
});

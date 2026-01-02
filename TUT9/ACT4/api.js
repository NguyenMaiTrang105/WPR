const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");
const bodyParser = require("body-parser");
const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "register",
});
db.connect((err) => {
  if (err) throw err;
  console.log("Connected successful to the database");
});
app.set("view engine", "ejs");
app.get("/register", (req, res) => {
  res.render("register", {
    errors: {},
    old: {},
    success: null,
  });
});
app.post("/register", (req, res) => {
  let { username, password, re_password } = req.body;
  let errors = {};
  username = username ? username.trim() : "";
  let old = { username };
  if (!username) {
    errors.username = "Please enter username";
  }
  if (!password) {
    errors.password = "Password is required";
  }
  if (re_password !== password) {
    errors.re_password = "Password do not match";
  }
  if (Object.keys(errors).length > 0) {
    return res.render("register", { errors, old, success: null });
  }
  db.query(
    "SELECT * FROM users WHERE username = ?",
    [username],
    async (err, results) => {
      if (err) throw err;
      if (results.length > 0) {
        errors.username = "Username already exists";
        return res.render("register", { errors, old, success: null });
      }
      const hashPassword = await bcrypt.hash(password, 10);
      db.query(
        "INSERT INTO users (username,password) VALUES (?,?)",
        [username, hashPassword],
        (err) => {
          if (err) throw err;
          res.render("register", {
            errors: {},
            old: {},
            success: "Registration successful",
          });
        }
      );
    }
  );
});
app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});

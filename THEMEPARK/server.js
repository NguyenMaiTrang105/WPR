const express = require("express");
const app = express();
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cors());
app.use(express.json());
app.use(express.static("public"));
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "themepark",
});
db.connect((err) => {
  if (err) throw err;
  console.log(" Connected to SQL");
});

app.get("/", (req, res) => {
  res.send(" Themepark API is running!");
});

//  API lấy danh sách công viên
app.get("/themepark", (req, res) => {
  const sql = "SELECT PARK_CODE, PARK_NAME FROM themepark";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("❌ SQL error:", err);
      res.status(500).send("Database error");
      return;
    }
    res.json(results);
  });
});

//  API lấy vé theo công viên
app.get("/ticket/:parkcode", (req, res) => {
  const parkcode = req.params.parkcode;
  const sql =
    "SELECT TICKET_TYPE, TICKET_PRICE FROM ticket WHERE PARK_CODE = ?";
  db.query(sql, [parkcode], (err, results) => {
    if (err) {
      console.error(" SQL error:", err);
      res.status(500).send("Database error");
      return;
    }
    res.json(results);
  });
});
/*___________________LOGIN & REGISTRATION*/
/* _____________Registration */
app.post("/registration", (req, res) => {
  let { regUsername, regPassword, reEnter } = req.body;
  if (!regUsername) {
    return res.json("Username is required");
  }
  if (!regPassword) {
    return res.json("Password is required");
  }
  if (reEnter !== regPassword) {
    return res.json("Password do not match please enter again");
  }
  regUsername = regUsername ? regUsername.trim() : "";
  db.query(
    "SELECT * FROM users WHERE username = ?",
    [regUsername],
    (err, results) => {
      if (err) throw err;
      if (results.length > 0) {
        return res.json({ success: true, message: "Username already exist" });
      }
      db.query(
        "INSERT INTO users (username,password) VALUES (?,?)",
        [regUsername, regPassword],
        (err) => {
          if (err) throw err;
          res.json({ success: true, message: "Registration successful" });
        }
      );
    }
  );
});
/*________________LOGIN*/
app.post("/login", (req, res) => {
  let { username, password } = req.body;
  db.query(
    "SELECT * FROM users WHERE username = ? AND password = ?",
    [username, password],
    (err, results) => {
      if (err) throw err;
      if (results.length > 0) {
        return res.json({ message: "Login successfully" });
      }
    }
  );
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});

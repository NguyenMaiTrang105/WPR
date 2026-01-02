const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "gamestore",
});

db.connect((err) => {
  if (err) throw err;
  console.log("Connected to sql");
});

app.get("/games/genres", (req, res) => {
  const sql = "SELECT * FROM genres ORDER BY genre_name ASC";
  db.query(sql, (err, results) => {
    if (err) {
      throw err;
    }
    res.json(results);
  });
});
app.get(`/games/list/:genreid/:year`, (req, res) => {
  const { genreid, year } = req.params;
  if (!genreid || !year) {
    throw err;
  }
  const sql = `SELECT id, name, platform, publisher from games WHERE genre=? and release_year =? LIMIT 10 `;
  db.query(sql, [genreid, year], (err, results) => {
    if (err) {
      throw err;
    }
    res.json(results);
  });
});
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

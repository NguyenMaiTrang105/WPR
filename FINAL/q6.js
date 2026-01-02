const express = require("express");
const mysql = require("mysql2");
const app = express();
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "gamestore",
});
db.connect((err) => {
  if (err) throw err;
  console.log("Connected succesfully");
});
app.get("/getgame/:id", async (req, res) => {
  const id = req.params.id;
  const sql = "SELECT id, name, release_year FROM games WHERE id = ? ";
  db.query(sql, [id], (err, result) => {
    if (err) throw err;
    if (result.length === 0) {
      return res.json({ message: "Game not found" });
    }
    res.json(result);
  });
});

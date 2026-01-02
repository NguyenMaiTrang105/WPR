const express = require("express");
const sql = require("mysql2");
const app = express();
const db = sql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "gamestore",
});
db.connect((err) => {
  if (err) throw err;
  console.log("Connected successfully");
});
app.get("/getgame/:id", async (req, res) => {
  const id = req.params.id;
  db.query(
    `SELECT id, name, release_year FROM games WHERE id=?`,
    [id],
    (err, result) => {
      if (err) {
        throw err;
      }
      res.json(result);
    }
  );
});
app.listen(3000, () => {
  console.log("Server running on port http://localhost:3000");
});

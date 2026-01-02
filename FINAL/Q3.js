const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors());
app.use(express.json());

app.get("/greet", (req, res) => {
  const name = req.query.name;
  res.send(`Welcome, ${name}`);
});

app.post("/square", (req, res) => {
  const number = req.body.number;
  const square = number * number;
  res.json(square);
});
app.listen(8080, () => {
  console.log("Server is running on port http://localhost:8080");
});

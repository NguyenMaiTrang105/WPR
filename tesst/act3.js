const express = require("express");
const app = express();
app.use(express.json());

app.get("/greet", (req, res) => {
  const name = req.query.name;
  res.send(`Welcome, ${name} !`);
});
app.post("/square", (req, res) => {
  const number = req.body.number;
  if (isNaN(number)) {
    res.json({ Messsage: "Please enter a valid number" });
  }
  const square = number * number;
  res.json({ number: number, square: square });
});
app.listen(8080, () => {
  console.log("Server is running on http://localhost:8080");
});

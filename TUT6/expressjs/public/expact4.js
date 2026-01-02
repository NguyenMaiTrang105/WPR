"use strict";
const express = require("express");
const app = express();
const PORT = 3000;
app.get("/hello", (req, res) => {
  const name = req.query.name || "Guest";
  res.send(`Hello ${name}`);
});
app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}`);
});

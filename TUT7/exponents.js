"use strict";
const express = require("express");
const app = express();
const PORT = 3000;
app.get("/math/power/:base/:exponent", (req, res) => {
  const base = parseFloat(req.params.base);
  const exponent = parseFloat(req.params.exponent);
  if (isNaN(base) || isNaN(exponent)) {
    return res
      .status(400)
      .json({ error: "Base and exponent must be a number" });
  }
  const result = Math.pow(base, exponent);
  const response = { result };
  if (req.query.root == "true") {
    response.root = Math.sqrt(base);
  }
  res.json(response);
});
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

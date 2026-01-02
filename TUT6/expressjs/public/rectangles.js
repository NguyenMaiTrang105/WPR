"use strict";
const express = require("express");
const app = express();
const PORT = 3000;
// Route GET /math/rectangle/:width/:height
app.get("/math/rectangle/:width/:height", (req, res) => {
  const width = parseFloat(req.params.width);
  const height = parseFloat(req.params.height);
  if (isNaN(width) || width < 0) {
    return res.status(400).json({ error: "Width must be a positive" });
  }
  if (isNaN(height) || height < 0) {
    return res.status(400).json({ error: "Height must be a positive" });
  }
  const area = width * height;
  const perimeter = (width + height) * 2;
  res.json({
    area: parseFloat(area.toFixed(2)),
    perimeter: parseFloat(perimeter.toFixed(2)),
  });
});
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

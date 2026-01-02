"use strict";
const express = require("express");
const app = express();
const PORT = 3000;

// Route GET /math/circle/:r
app.get("/math/circle/:r", (req, res) => {
  const r = parseFloat(req.params.r); // Lấy radius từ URL

  if (isNaN(r) || r < 0) {
    return res.status(400).json({ error: "Radius must be a positive number" });
  }

  const area = Math.PI * r * r;
  const circumference = 2 * Math.PI * r;

  // Trả JSON với 2 chữ số thập phân
  res.json({
    area: parseFloat(area.toFixed(2)),
    circumference: parseFloat(circumference.toFixed(2)),
  });
});

// Chạy server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

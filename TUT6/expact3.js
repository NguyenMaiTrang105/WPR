const express = require("express");
const fs = require("fs");
const path = require("path");
const { getProducts } = require("./dataProvider");
const app = express();
app.use(express.json());
const filePath = path.join(__dirname, "products.json");
function svaeProducts(products) {
  fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
}
app.get("/products", (req, res) => {
  const products = getProducts();
  res.json(products);
});
app.get("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const products = getProducts();
  const product = products.find((p) => p.id === id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});
app.post("/products", (req, res) => {
  const products = getProducts();
  const newProduct = req.body;
  const maxId = products.reduce((max, p) => Math.max(max, p.id), 0);
  newProduct.id = maxId + 1;
  products.push(newProduct);
  svaeProducts(products);
  res.status(201).json(newProduct);
});

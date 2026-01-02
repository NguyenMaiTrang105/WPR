const url = require("url");
const server = require("./server");
const products = require("./dataProvider");
const { json } = require("stream/consumers");
// create server
server.on("request", (req, res) => {
  // phân tích url,  true để phân tích query string
  const parseURL = url.parse(req.url, true);
  // lấy đường dẫn chính không gồm query string
  const path = parseURL.pathname;
  const method = req.method;
  // GET: list of all product
  if (method === "GET" && path === "/products") {
    res.writeHead(200, { "Content-Type": "application/json" });
    // res.end chỉ nhận chuỗi hoặc bufer nên cần JSON.stringify để chuyển thành chuỗi hợp lệ
    res.end(JSON.stringify(products));
  }
  //GET/products/:id
  else if (method === "GET" && path.startsWith("/products/")) {
    const id = path.split("/")[2];
    const product = products.find((p) => p.id === id);
    if (product) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(product));
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "Product not found" }));
    }
  }
  // POST: add new product
  else if (method === "POST" && path === "/products") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      const newProduct = JSON.parse(body);
      newProduct.id = products.length + 1;
      products.push(newProduct);
      res.writeHead(210, { "Content-Type": "application/json" });
      res.end(JSON.stringify(newProduct));
    });
  }
  //PUT:id
  else if (method === "PUT" && path.startsWith("/products")) {
    const id = path.split("/")[2];
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      const updated = JSON.parse(body);
      let product = products.find((p) => p.id === id);
      if (product) {
        Object.assign(product, updated);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(product));
      } else {
        res.writeHead(404, { "Content-Type": "applicationn/json" });
        res.end(JSON.stringify({ message: "Product not found" }));
      }
    });
  } else if (method === "DELETE" && path.startsWith("/products/")) {
    const id = path.split("/")[2];
    const index = products.find((p) => p.id === id);
    if (index !== -1) {
      products.splice(index, 1);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "Product deleted successfully" }));
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "Product not found" }));
    }
  }
});

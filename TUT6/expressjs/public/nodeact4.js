"use strict";
const http = require("http");
const url = require("url");
const PORT = 3000;
const server = http.createServer((req, res) => {
  const q = url.parse(req.url, true);
  if (q.pathname === "/hello") {
    const name = q.query.name || "Guest";
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(`Hello ${name}`);
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  }
});
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

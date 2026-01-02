const http = require("http");
const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain;charset=utf-8");
  res.end("Hello world from Node.js");
});
server.listen(3000, "localhost", () => {
  console.log("Server running at http://localhost:3000/");
});

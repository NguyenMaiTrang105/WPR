const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.get("/page1", (req, res) => {
  const userName = req.cookies.user_name;
  if (userName) {
    res.status(202).send(`<h1>Welcome ${userName}</h1`);
  } else {
    res.status(404).send(`You’re not recognized.<br />
Please register your name <a href="/page2">here</a>.
`);
  }
});
app.get("/page2", (req, res) => {
  res.send(`
    <form method="POST" action="/page2">
      <label>Enter your name:</label>
      <input type="text" name="user_name" required />
      <button type="submit">Save</button>
    </form>
  `);
});
app.post("/page2", (req, res) => {
  const { user_name } = req.body;
  // set cookies expried in 1 min
  res.cookie("user_name", user_name, { maxAge: 60 * 1000 });
  res.send(`
    <p>Cookie saved! Hello, ${user_name}.</p>
    <p><a href="/page1">Go to Page 1</a></p>
  `);
});
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/page1`);
});

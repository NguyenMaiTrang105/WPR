const express = require("express");
const app = express();
const userRoutes = require("./routes/userRoutes");
const cookieMiddleware = require("./middleware/cookieMiddleware");
app.set("view engine", "hbs");
app.use(express.urlencoded({ extended: true }));
app.use(cookieMiddleware);
app.use("/", userRoutes);
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

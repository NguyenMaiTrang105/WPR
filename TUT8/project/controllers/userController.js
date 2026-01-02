const UserModel = require("../models/userModel");
class UserController {
  static showLogin(req, res) {
    res.render("login", { error: null });
  }
  static login(req, res) {
    const { username, password } = req.body;
    const user = UserModel.validateUser(username, password);
    if (user) {
      res.cookie("user", username, { httpOnly: true });
      res.redirect("/profile");
    } else {
      res.render("login", { error: "Username or password is not incorrect" });
    }
  }
  static profile(req, res) {
    const username = req.cookie.user;
    if (username) {
      res.render("profile", { username });
    } else {
      res.redirect("/login");
    }
  }
}
module.exports = UserController;

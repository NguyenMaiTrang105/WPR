const fs = require("fs");
const path = require("path");
const usersFile = path.join(__dirname, "../users.join");
class UserModel {
  static getAllUser() {
    const data = fs.readFileSync(usersFile, "utf-8");
    return JSON.parse(data);
  }
  static validateUser(username, password) {
    const users = this.getAllUser();
    return users.find(
      (user) => user.username === username && user.password === password
    );
  }
}
module.exports = UserModel;

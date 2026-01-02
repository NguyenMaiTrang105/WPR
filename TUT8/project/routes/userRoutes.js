const express = require("express");
const router = express.Router();
const UserController = require("../controllers/userController");
router.get("/login", UserController.showLogin);
router.post("/login", UserController.login);
router.get("/profile", UserController.profile);
module.exports = router;

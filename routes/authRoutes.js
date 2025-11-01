const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// تسجيل مستخدم جديد
router.post("/register", authController.registerUser);

// تسجيل دخول المستخدم
router.post("/login", authController.loginUser);

module.exports = router;


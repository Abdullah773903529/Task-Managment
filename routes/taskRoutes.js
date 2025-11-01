const express = require("express");
const router = express.Router();
const { addTask } = require("../controllers/taskController");

// ميدلوير للتحقق من تسجيل الدخول
function isAuthenticated(req, res, next) {
  if (req.session.user) {
    next();
  } else {
    res.redirect("/login.html");
  }
}

// راوت لإضافة مهمة جديدة
router.post("/add", isAuthenticated, addTask);

// يمكن إضافة راوتات أخرى لاحقًا مثل عرض المهام، تعديل، حذف...
// مثال: router.get("/all", isAuthenticated, getAllTasks);

module.exports = router;

// controllers/taskController.js
const TaskDB = require("../models/taskschma");

// إضافة مهمة جديدة
const addTask = async (req, res) => {
  try {
    const mydata = new TaskDB({
      title: req.body.title,
      description: req.body.description,
      priority: req.body.priority,
      due_date: req.body.due_date,
      status: req.body.status, // يجب أن تكون القيمة ضمن enum الخاص بـ TaskSchema
      assignee: req.session.user._id // تعبئة المستخدم المسجل دخول تلقائياً
    });

    await mydata.save();
    res.redirect("/dashboard.html");
  } catch (e) {
    console.log("Error adding task:", e);
    res.status(500).send("Error adding task");
  }
};

// تصدير الدالة
module.exports = { addTask };

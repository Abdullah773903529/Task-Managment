const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// تعريف مخطط المهمة
const Taskschema = new Schema({
    title: { type: String, required: true },
    description: { type: String },
    priority: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
    due_date: { type: Date },
    assignee: { type: Schema.Types.ObjectId, ref: "UserDB", required: true }, // ربط بالمستخدم
    status: { type: String, enum: ["Pending", "In Progress", "Completed"], default: "Pending" }
});

// إنشاء الموديل
const TaskDB = mongoose.model('TaskDB', Taskschema);

module.exports = TaskDB;

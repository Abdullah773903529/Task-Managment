const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcryptjs");
const Schema = mongoose.Schema;

const Userschema = new Schema({
  username: { type: String, required: true, trim: true },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    validate: [validator.isEmail, "Invalid email"],
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    trim: true,
    select: false,
  },
  status: { type: String, default: "Active" },
  role: { type: String, default: "User" },
});

// Hash password before saving
Userschema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Compare password
Userschema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

const UserDB = mongoose.model("UserDB", Userschema);
module.exports = UserDB;

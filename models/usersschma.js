const { status } = require('express/lib/response');
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// define schema
const Userschema = new Schema({
    // username: String,
    // email: String,
    // password: String,
    // status: String,
    // role: String
    username: {
        type: String,
        required: true, // اسم المستخدم مطلوب
      },
      email: {
        type: String,
        required: true, // البريد الإلكتروني مطلوب
        unique: true,   // يجب أن يكون فريدًا
      },
      password: {
        type: String,
       
      },
      status: {
        type: String,
        default: "Active", // القيمة الافتراضية للحالة
      },
      role: {
        type: String,
        default: "User", // القيمة الافتراضية للدور
      },

});

// create model
const UserDB = mongoose.model('UserDB', Userschema);
// export model
module.exports = UserDB;
    

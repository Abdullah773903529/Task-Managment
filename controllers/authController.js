const User = require("../models/usersschma");
const bcrypt = require("bcryptjs");

// register a new user

const registerUser = async (req, res) => {
  try {
    const { username, email, password, status, role } = req.body;

    // تحقق إذا كان المستخدم موجود مسبقًا
    const existUser = await User.findOne({ email });
    if (existUser) {
      return res.send("User already exists"); // أو يمكنك إظهار رسالة في الصفحة
    }

    // ✅ لا نحتاج إلى تشفير كلمة المرور هنا
    // لأن التشفير يتم تلقائيًا في الـ Schema داخل pre('save')

    // إنشاء مستخدم جديد
    const newUser = new User({
      username,
      email,
      password, // نمررها مباشرة
      status,
      role,
    });

    await newUser.save();

    // بعد التسجيل الناجح، التوجيه إلى صفحة المستخدمين
    res.redirect("/users.html");
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).send("Error registering user");
  }
};
// login user

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.send("Invalid email or password");
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.send("Invalid email or password");
    }

    // حفظ المستخدم في الجلسة
    req.session.user = {
      _id: user._id,
      username: user.username,
      email: user.email,
      role: user.role
    };

    res.redirect("/dashboard.html");
  } catch (error) {
    console.error("Error logging in user:", error);
    res.status(500).send("Error logging in user");
  }
};

// const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email }).select("+password"); // اختر كلمة المرور لأنها select:false

//     if (!user) {
//       return res.send("Invalid email or password");
//     }

//     const isPasswordValid = await user.comparePassword(password);
//     if (!isPasswordValid) {
//       return res.send("Invalid email or password");
//     }

//     // تخزين بيانات المستخدم في الجلسة
//     req.session.user = {
//       id: user._id,
//       username: user.username,
//       email: user.email
//     };

//     res.redirect("/dashboard.html");
//   } catch (error) {
//     console.error(error);
//     res.status(500).send("Error logging in user");
//   }
// };

// const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // تحقق من أن البيانات مرسلة فعلاً
//     if (!email || !password) {
//       return res.status(400).send("Please provide both email and password");
//     }

//     // البحث عن المستخدم بالبريد الإلكتروني
//     const user = await User.findOne({ email }).select("+password");

//     // إذا لم يوجد المستخدم
//     if (!user) {
//       return res.status(400).send("Invalid email or password");
//     }

//     // التحقق من كلمة المرور (مقارنة بين المدخلة والمشفّرة في قاعدة البيانات)
//     const isPasswordValid = await bcrypt.compare(password, user.password);

//     // إذا كانت كلمة المرور غير صحيحة
//     if (!isPasswordValid) {
//       return res.status(400).send("Invalid email or password");
//     }

//     // إذا تم التحقق بنجاح → تحويل المستخدم إلى صفحة معينة
//     res.redirect("/users.html");
//   } catch (error) {
//     console.error("Error logging in user:", error);
//     res.status(500).send("Error logging in user");
//   }
// };

  
  

module.exports = { registerUser, loginUser };




// const User = require("../models/usersschma");

// const req = require("express/lib/request");
// const { model } = require("mongoose");

// // register a new user
// const registerUser = async (req, res) => {
//   try {

//     const {username, email, password, status, role} = req.body;
//     // check if user exist
//     const existUser = await User.findOne({ email });
//     if (existUser) {
//       return res.status(400).json({ message: "User already exist" });
//     }
//     //create a new user
//     const newUser = new User({username, email, password, status, role});
//     await newUser.save();
//   } catch (error) {
//     res.status(500).json({
//         message: "Error registring user",
//         error:error.message,
//     });
//   }
// };

// //login user
// const loginuser = async (req, res) => {
//     try {
//         const {email, password} = req.body;

//         //check if user exist
//         const user = await user.findOne({email});
//         if(!user){
//             return res.status(400).json({message:"Invalid email or password"});
//         }

//         //check password correct
//         const isPasswordValid = await user.comparePassword(password);
//         if(!isPasswordValid){
//             return res.status(400).json({message:"Invalid email or password"});
//         }
//         res.status(200).json({message: "Login successful"});
//     } catch (error) {
        
//     }
// };

// module.exports = { registerUser, loginuser };

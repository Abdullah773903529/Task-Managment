const express = require("express");
const app = express();
const port = 3000;
const mongoose = require("mongoose");
const path = require("path");
const livereload = require("livereload");
const connectLivereload = require("connect-livereload");
const session = require("express-session");

const TaskDB = require("./models/taskschma");
const UserDB = require("./models/usersschma");

// إعدادات Express
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

// إعداد الجلسات
app.use(session({
    secret: "your_secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 } // ساعة واحدة
}));

// Auto refresh
const liveReloadServer = livereload.createServer();
liveReloadServer.watch(path.join(__dirname, "public"));
app.use(connectLivereload());

liveReloadServer.server.once("connection", () => {
  setTimeout(() => liveReloadServer.refresh("/"), 100);
});

// Middleware للتحقق من تسجيل الدخول
function isAuthenticated(req, res, next) {
  if (req.session.user) {
      next(); // المستخدم مسجل دخول
  } else {
      res.redirect("/login.html"); // غير مسجل دخول
  }
}

// ربط routes auth
const authRoutes = require('./routes/authRoutes');
app.use('/auth', authRoutes); // جميع الطلبات على /auth/...

// صفحات مفتوحة للجميع
app.get("/", (req, res) => res.redirect("/login.html"));
app.get("/login.html", (req, res) => res.render("login"));
app.get("/register.html", (req, res) => res.render("register"));

// صفحات محمية
app.get("/dashboard.html", isAuthenticated, (req, res) => {
  res.render("dashboard", { user: req.session.user });
});

app.get("/tasks.html", isAuthenticated, (req, res) => {
  res.render("tasks", { user: req.session.user });
});

app.get("/users.html", isAuthenticated, async (req, res) => {
  try {
    const data = await UserDB.find();
    res.render("users", { usersdata: data, user: req.session.user });
  } catch (e) {
    console.log(e);
    res.status(500).send("Error loading users");
  }
});

app.get("/roles.html", isAuthenticated, (req, res) => {
  res.render("roles", { user: req.session.user });
});


const taskRoutes = require("./routes/taskRoutes");
// تمرير الميدلوير من app.js مباشرة
app.use("/tasks", (req, res, next) => isAuthenticated(req, res, next), taskRoutes);


// إضافة مستخدم جديد (صفحة محمية)
app.post("/users.html", isAuthenticated, async (req, res) => {
  try {
    const mydata = new UserDB(req.body);
    await mydata.save();
    res.redirect("/users.html");
  } catch (e) {
    console.log(e);
    res.status(500).send("Error adding user");
  }
});

// تسجيل الخروج
app.get("/logout", isAuthenticated, (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).send("Error logging out");
    res.redirect("/login.html");
  });
});

// الاتصال بقاعدة البيانات
mongoose.connect(
  "mongodb+srv://AbdullahMohammedShamsan_db_user:RBPjiadUezPEGaq4@cluster0.b6mtopw.mongodb.net/all-data?retryWrites=true&w=majority&appName=Cluster0"
)
.then(() => {
  app.listen(port, () => {
    console.log("connected to db");
    console.log(`http://localhost:${port}/`);
  });
})
.catch((e) => {
  console.log(e);
});

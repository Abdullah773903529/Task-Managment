const express = require("express");
const app = express();
const port = 3000;
const mongoose = require("mongoose");
app.use(express.urlencoded({ extended: true }));
const TaskDB = require("./models/taskschma");
const UserDB = require("./models/usersschma");
app.set("view engine", "ejs");
app.use(express.static("public"));

// Auto refresh
const path = require("path");
const livereload = require("livereload");
const liveReloadServer = livereload.createServer();
liveReloadServer.watch(path.join(__dirname, "public"));

const connectLivereload = require("connect-livereload");
app.use(connectLivereload());

liveReloadServer.server.once("connection", () => {
  setTimeout(() => {
    liveReloadServer.refresh("/");
  }, 100);
});

app.get("/", (req, res) => {
  res.render("login",{});

  // mydata = Mydata.find()
  //   .then((data) => {
  //     // to find all data in database
  //   })
  //   .catch((e) => {
  //     console.log(e);
  //   });
  // //
});
app.get("/dashboard.html", (req, res) => {
  res.render("dashboard", {});
});

app.get("/users.html", (req, res) => {
 
  userdb = UserDB.find()
  .then((data) => {
    // to find all data in database
    res.render("users", { usersdata: data });
  })
  .catch((e) => {
    console.log(e);
  });
});

app.get("/roles.html", (req, res) => {
  res.render("roles", {});
});

app.get("/tasks.html", (req, res) => {
  res.render("tasks", {});
});

app.get("/login.html", (req, res) => {
  res.render("login", {});
});

app.get("/register.html", (req, res) => {
  res.render("register", {});
});





mongoose
  .connect(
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




  
app.post("/dashboard.html", (req, res) => {

  const mydata = new TaskDB(req.body);
  mydata
    .save()
    .then(() => {
      res.redirect("/dashboard.html");
    })
    .catch((e) => {
      console.log(e);
    });
});

app.post("/users.html", (req, res) => {
 
  const mydata = new UserDB(req.body);
  mydata
    .save()
    .then(() => {
      res.redirect("/users.html");
    })
    .catch((e) => {
      console.log(e);
    });
});

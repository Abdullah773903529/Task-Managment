const express = require("express");
const app = express();
const port = 3000;
const mongoose = require("mongoose");
app.use(express.urlencoded({ extended: true }));
const Mydata = require("./models/mydataschma");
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
  res.render("users", {});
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




  
app.post("/", (req, res) => {
  console.log(req.body);
  const mydata = new Mydata(req.body);
  mydata
    .save()
    .then(() => {
      res.redirect("/");
    })
    .catch((e) => {
      console.log(e);
    });
});

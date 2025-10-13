const express = require('express')
const app = express()
const port = 3000
const mongoose = require('mongoose');
app.use(express.urlencoded({extended:true}));
const Mydata = require('./models/mydataschma');
app.set('view engine', 'ejs');
app.use(express.static('public'));

// Auto refresh
const path = require('path');
const livereload = require('livereload');
const liveReloadServer = livereload.createServer();
liveReloadServer.watch(path.join(__dirname, 'public'));


const connectLivereload = require('connect-livereload');
app.use(connectLivereload());

liveReloadServer.server.once("connection", () => {
  setTimeout(() => {
    liveReloadServer.refresh("/");
  }, 100);
});

app.get('/', (req, res) => {
  mydata=Mydata.find().then((data)=>{// to find all data in database
    res.render('home',{title:'Home Page',mydata:data})
  }).catch((e)=>{
    console.log(e)
  });
  //

})




mongoose.connect('mongodb+srv://AbdullahMohammedShamsan_db_user:RBPjiadUezPEGaq4@cluster0.b6mtopw.mongodb.net/all-data?retryWrites=true&w=majority&appName=Cluster0').
then(()=>{
  app.listen(port, () => {
    console.log('connected to db')
    console.log(`http://localhost:${port}/`)
  })
}).catch((e)=>{
    console.log(e)
});


app.post("/",(req,res)=>{
  console.log(req.body);
  const mydata=new Mydata(req.body);
  mydata.save().then(()=>{
    res.redirect("/")
  }).catch((e)=>{
    console.log(e)
  });

});

const express = require('express')
const app = express()
const port = 3000
const mongoose = require('mongoose');
app.use(express.urlencoded({extended:true}));
const Mydata = require('./models/mydataschma');


app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/home.html')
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

const express = require('express')
const app = express()
const port = 3000
const mongoose = require('mongoose');

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/home.html')
})




mongoose.connect('mongodb+srv://AbdullahMohammedShamsan_db_user:RBPjiadUezPEGaq4@cluster0.b6mtopw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0').then(()=>{
  app.listen(port, () => {
    console.log(`http://localhost:${port}/`)
  })
}).catch((e)=>{
    console.log(e)
});

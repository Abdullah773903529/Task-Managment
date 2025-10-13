const mongoose=require("mongoose");
const Schema=mongoose.Schema;

//difine schema
const articaleschema = new Schema({
    username:String
});
//create model
const Mydata = mongoose.model('Mydata',articaleschema);
//export model
module.exports=Mydata;
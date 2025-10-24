const mongoose=require("mongoose");
const Schema=mongoose.Schema;

//difine schema
const Taskschema = new Schema({
    title:String,
    discribtion:String,
    priority:String,
    due_date:Date,
    assignee:String,
    status:String
});
//create model
const TaskDB = mongoose.model('TaskDB',Taskschema);
//export model
module.exports=TaskDB;
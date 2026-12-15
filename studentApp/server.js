const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.urlencoded({extended:true}));

mongoose.connect('mongodb://localhost:27017/studentApp').then(() => {
    console.log("mongodb connection successful");
}).catch((err) => {
    console.log(err);
})

const studentSchema = new mongoose.Schema({
    name: String,
    rollno: Number,
    branch: String
});
// create model for student form
const student = mongoose.model("Student", studentSchema);
// display html form
const path=require("path");
app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"));
});
// store student data
app.post("/addStudent",async(req,res)=>{
    const student=new Student({
        name:req.body.name,
        email:req.body.email,
        rollno:req.body.rollno,
        branch:req.body.branch
    });
    await student.save();
    res.send("Student data saved successfully");
    })
    // start server
    app.listen(3000,()=>{
        console.log("server started running on port 3000");
    });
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

const student = mongoose.model("Student", studentSchema);

const path = require("path");

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/addStudent", async(req, res) => {
    const student = new student({
        name: req.body.name,
        email:req.body.email,
        rollno: req.body.rollno,
        branch:req.body.branch
    });
    await student.save();
    res.send("student data saved successfully");
});

app.listen(3000, () => {
    console.log("server is running on port 3000");
});
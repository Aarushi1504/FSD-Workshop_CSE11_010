
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import student from "./model/student.js"
import Student from './model/student.js';

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected Successfully!");

    app.listen(process.env.PORT || 3000, () => {
        console.log("Server running on port 3000");
    });
})
.catch((error) => {
    console.log("MongoDB Connection Failed:", error.message);
});
//1. insert data
app.post('/students',async (req,res)=>{
    const student=new student(req.body);
    await student.save();
    res.send("Student Added Successfully!");
    });
//get data-read
app.get('/students',async(req,res)=>{
    const students=await Student.find();
    res.json(students);
});
//update data -put 
app.put('./students/:id',async(req, res)=>{
    const student =await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true}
    );
    res.json(student);
});
// delete data
app.delete('/students/:id', async (req, res)=>{
    await Student.findByIdAndDelete(req.params.id);
    res.send("Student Deleted Successfully!")
});
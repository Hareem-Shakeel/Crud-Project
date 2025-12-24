// In the Controller File we define the logic of the Program 
import  Student from "../models/studentModel.js";
import cloudinary from "../config/cloudinary.js";
import { sendMail } from "../mailsent.js";
import jwt from "jsonwebtoken";
// Register Student Here

export const CreateStudent = async (req, res) => {
    console.log("Incoming request body:", req.body); 
    try {
        const { student_name, student_id, enroll_courses, student_age, email, password } = req.body;
        let avatar_url=null;
        if(req.file){
const result=await cloudinary.uploader.upload(req.file.path,{
    folder:"avatars"
});
avatar_url=result.secure_url;
        }
        console.log({ student_name, student_id, enroll_courses, student_age, email, password }); 
        const newStudent = await Student.create({ student_name, student_id, enroll_courses, student_age, email, password ,avatar:avatar_url});
        console.log("Created Student:", newStudent); 
        // Send Mail to the student
          await sendMail(
            newStudent.email,
            "Account Created Successfully 🎉",
            `<h3>Hello ${newStudent.student_name},</h3>
            <p>Your student account has been successfully created!</p>
            <p>Student ID: <strong>${newStudent.student_id}</strong></p>
            <br><p>Thank you!</p>`
        );
        res.status(201).json({
            message: "Student Created Successfully",
            student: newStudent
        });
    } catch (error) {
        console.log("Error:", error);
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message, errors: error.errors });
        } else if (error.code === 11000) {
            return res.status(400).json({ message: "Student ID must be unique", keyValue: error.keyValue });
        }
        res.status(500).send(error);
    }
};
// Login Student

export const Login=async (req,res)=>{
try {
    const {email,password}=req.body;
    const student=await Student.findOne({email});
if(!student){
 return res.status(404).json({message:"Student not found"});
}
 const isMatch=await student.comparePassword(password)
 if(!isMatch){
    return res.status(400).json({
        message:"Invalid Password"
    });
 }  
//   Grnerate Token
 const token=jwt.sign({id:student._id},
    process.env.JWT_SECRET,
    {expiresIn:"2h"}
 );
// Return Token
 res.status(200).json({
      message: "Login Successful",
      token,
      student: {
        student_name: student.student_name,
        student_id: student.student_id,
        email: student.email,
        enroll_courses: student.enroll_courses,
        student_age: student.student_age,
      },
    });


} catch (error) {
    res.status(500).send(error);
}
}
// Read Student
export const ReadStudent=async(req,res)=>{
    try {
        const students=await Student.find({student_age:{$gt:10}});
        console.log(`Student greater than 10 Years: ${students}`);
        res.status(200).json(students);
    } catch (error) {
       res.status(500).send(error);
    }

}
// Update Student
export const UpdateStudent=async(req,res)=>{
    try {
          const studentId=req.params.id;
        const student=await Student.findById(studentId);
        if(!student){
   return res.status(404).send("Student not found");
        }
      const recordUpdation=await Student.findByIdAndUpdate(studentId,
            {
                student_name: req.body.student_name,
                student_id: req.body.student_id,
                enroll_courses: req.body.enroll_courses,
                student_age: req.body.student_age
            },
            { new: true } 
        );
        console.log(`Updated Age of Stuents :${recordUpdation}`);
        res.status(200).json({
            message:"student Record Updated Successfully:",
            student:recordUpdation
        })
    } catch (error) {
        res.status(500).send(error);
    }

}
// Delete Student
export const DeleteStudent=async(req,res)=>{
    try {
        const studentId=req.params.id;
        const student=await Student.findById(studentId);
        if(!student){
   return res.status(404).send("Student not found");
        } 
          const deleteRecord = await Student.findByIdAndDelete(studentId);
        console.log(`Deleted Student :${deleteRecord}`);
        res.status(200).json({
            message:"Student Deleted Successfully"
        });
       
    } catch (error) {
        res.status(500).send(error);
    }
}
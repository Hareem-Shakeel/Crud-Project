// In model.js We create the database Schema File 
import mongoose from "mongoose";
import bcrypt from "bcrypt";
// Step 2 User Schema 
const userSchema=new mongoose.Schema({
    student_name:{type:String,required:true},
    student_id:{type: Number,required:true, unique:true},
    enroll_courses:{type:[String],required:true},
    student_age:{type:Number,required:true,min:5},
    email:{type:String,required:true,unique:true, match: /.+\@.+\..+/},
    password:{type:String, required:true},
    avatar:{type:String}
},
    // Automatically Update the time in database
    {
        timestamps:true
    }
)
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});
userSchema.methods.comparePassword=async function(plainPassword) {
    return bcrypt.compare(plainPassword,this.password);
}
// Step 3 Create Model
const Student=mongoose.model("student",userSchema);
export default Student;
// this is my database file 
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
// Step 1 For connection
try {
    await mongoose.connect(process.env.Mongo_Url);
     // for debgging  
    mongoose.set("debug",true);
} catch (error) {
    console.error(`Something Went Wrong : ${error}`);
   
    process.exit(); 
}
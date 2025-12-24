// In this file we need to define the Schema for 
import mongoose from "mongoose";


const blogSchema=mongoose.Schema({
    title:{type:String, required:true},
    content:{type:String, required:true},
    author_id:{type:mongoose.Schema.Types.ObjectId,required:true,ref:"student"},
    avatar:{type:String}
    },{
        timestamps:true
    });
    // Create A Model 
    const Blog=mongoose.model("blog",blogSchema);
    export default Blog;
// In This we Need To define Logic For Blog and Crud Operation

import Blog from "../models/BlogModel.js";
import { v2 as cloudinary } from "cloudinary";
// Creating Blog 
export const CreateBlog=async(req,res)=>{
    try{
        const {title,content}=req.body;
            let avatar_url=null;
                if(req.file){
        const result=await cloudinary.uploader.upload(req.file.path,{
            folder:"avatars"
        });    
        avatar_url=result.secure_url;
const newBlog=await Blog.create({title,content,author_id:req.user._id,avatar:avatar_url});
res.status(201).json({
    message:"Blog Created Successfully",
    Blog:newBlog
});
}
}catch(error){
        res.status(500).send(error)
    }
}
// Reading Blog 
export const ReadBlog=async(req,res)=>{
    try {
        const read=await Blog.find().populate("author_id","student_name email");
        console.log(`All The details Of Blog ${read}`);
        res.status(200).json(read);
    } catch (error) {
        res.status(500).send(error);
    }
}
// Blog Updation
export const UpdateBlog=async(req,res)=>{
    try {
        const blogId=req.params.id;
        const {title,content}=req.body;
        const blog=await Blog.findById(blogId);
        if(!blog)
return res.status(404).json({
    message:"Blog Not Found:"
});

    if (blog.author_id.toString() !== req.user._id.toString())
    return res.status(403).json({
message:"You are not allowed to Update this Blog:"});
if(title!==undefined)blog.title=title;
if(content!==undefined)blog.content=content;
const updateBlog= await blog.save();
        console.log(`Updated Blog of Stuents :${updateBlog}`);
        res.status(200).json({
            message:"Blog Updated Successfully:",
            Blog:updateBlog
        });
    } catch (error) {
        res.status(500).send(error);
    }
}

// Delete
export const DeleteBlog=async(req,res)=>{
    try {
        const blogId=req.params.id;
       
        const blog=await Blog.findById(blogId);
        if(!blog){
   return res.status(404).json({
    message:"Blog Not Found:"
   });
        }
        // check authorization
       
            if (blog.author_id.toString() !== req.user._id.toString()){
return res.status(403).send("You are not authorized to delete this Blog:");
        }      
          const deleteBlog= await Blog.findByIdAndDelete(blogId);
        console.log(`Deleted BLOG :${deleteBlog}`);
        res.status(200).send("Blog Deleted Successfully");   
    } catch (error) {
        res.status(500).send(error);
    }
}
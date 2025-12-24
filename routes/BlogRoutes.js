// In this file We define the ROutes For Blog 
import express from "express";
import { authStudent } from "../Middleware/middleware.js";
import avatarUpload from "../Middleware/multerConfig.js";
import {CreateBlog,ReadBlog,UpdateBlog,DeleteBlog} from "../Controllers/BlogController.js";
const blog_router=express.Router();
blog_router.post("/create",authStudent,avatarUpload.single("avatar"),CreateBlog);
blog_router.get("/find",ReadBlog);
blog_router.put("/update/:id",UpdateBlog);
blog_router.delete("/delete/:id",DeleteBlog);
export default blog_router;


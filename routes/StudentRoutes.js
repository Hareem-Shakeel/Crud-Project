// We Define All the Routes Here and Use Default Routing Technique
import express from "express";
import avatarUpload from "../Middleware/multerConfig.js"; 
import { CreateStudent,ReadStudent,UpdateStudent, DeleteStudent,Login } from "../Controllers/StudentController.js";
const router=express.Router();
router.post("/create", avatarUpload.single("avatar"), CreateStudent);
router.post("/login",Login);
router.get("/find",ReadStudent);
router.put("/update/:id",UpdateStudent);
router.delete("/delete/:id",DeleteStudent);
export default router;
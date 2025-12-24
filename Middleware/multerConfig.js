// In this file we add multer code 
import multer from "multer";
import path from "path";
const avatarStorage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"public/uploads/avatar");
},
filename:(req,file,cb)=>{
    const ext= path.extname(file.originalname);
    cb(null,`${Date.now()}_${Math.random()} ${ext}`);
}
});
const avatarFileFilter=(req,file,cb)=>{
    if(file.mimetype.startsWith("image/")){
        cb(null,true);
    }else{
        cb(new Error("Only Image files are allowed",false));
    }
};
const avatarUpload=multer({
    storage:avatarStorage,
    fileFilter:avatarFileFilter,
    limits:{fileSize:5*1024*1024}
});
export default avatarUpload;
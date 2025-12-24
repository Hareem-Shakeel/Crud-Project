// Authentication middleware 
import Student from "../models/studentModel.js";
import   jwt from "jsonwebtoken";
export const authStudent = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization; // must be 'headers' not 'header'
    if (!authHeader) return res.status(401).json({ message: "Token Not Provided" });

    const tokenParts = authHeader.split(" ");
    if (tokenParts.length !== 2 || tokenParts[0] !== "Bearer")
      return res.status(401).json({ message: "Invalid Token Format" });

    const token = tokenParts[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const student = await Student.findById(decoded.id);
    if (!student) return res.status(401).json({ message: "Student Not Found" });

    req.user = student; // attach student to request
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or Expired Token" });
  }
};


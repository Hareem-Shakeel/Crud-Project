// Main file where we create server and connect all routers
import express from "express";
import dotenv from "dotenv";
import blog_router from "./routes/BlogRoutes.js";
import "./config/mongodb.js";       
import router from "./routes/StudentRoutes.js";
import {authStudent} from "./Middleware/middleware.js"; 

dotenv.config();
const app = express();
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/public", express.static("public"));

// Routes
app.use("/student", router);
app.use("/blog",authStudent,blog_router);

// Default route
app.get("/", (req, res) => {
    res.send("Welcome To My First Mini Crud Project!");
});
// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is Running In ${PORT}`));

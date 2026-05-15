import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js";
import cors from "cors";

dotenv.config();
const app=express();
app.use(express.json());
app.use(cors());
app.use("/api/todos",taskRoutes);
connectDB();
 

app.listen(5000,()=>{ 
    console.log("Server started at http://localhost:5000");
});
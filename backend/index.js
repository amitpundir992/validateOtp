import dotenv from "dotenv"
dotenv.config({
    path:"./.env"
})

import express from "express";
import mongoose from "mongoose";
import  router  from "./routes/userRoute.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json())
app.use(express.urlencoded( {extended: true}))
app.use("/api/user",router)
app.use(cookieParser())

const PORT = process.env.PORT || 8000
mongoose.connect(process.env.MONGODB_URL)
.then(()=>{
    app.listen(PORT,()=>{
        console.log(`✅ Server running on http://localhost:${PORT}`);
    })
})
.catch((err)=>{
    console.error("❌ MongoDB connection error:", err);
})


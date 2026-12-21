import express from "express";
import "dotenv/config";
import cors from "cors";
import cookieParser from "cookie-parser";
import { process } from "ipaddr.js";

const app = express();

app.use(cors({
    origin: process.env.ORIGINS.split(","),
    credentials: true
}));
app.use(express.json())
app.use(express.json())

app.get("/",(req,res)=> res.send("Server is Live"))

const port = process.env.PORT || 3000;
//Centerlized error handler
app.use((err,_reg,res,_next)=>{
    console.error(`[Error] ${err.message}`);
    res.status(500).json({error:err.message})
})
app.listen(port, ()=>{
    console.log(`Server is running at http://localhost:${port}`)
})
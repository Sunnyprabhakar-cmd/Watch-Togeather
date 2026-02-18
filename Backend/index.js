import express from "express";

const app=express();
const port=3000;
app.get("/ping",(req,res)=>{
    console.log("got ping request");
})
app.post("/auth/login",(req,res)=>{
    console.log("Login is working");
})
app.listen(port,()=>{
    console.log(`Running on port number ${port}`);
})
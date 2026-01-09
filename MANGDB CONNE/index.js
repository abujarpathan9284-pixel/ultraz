const express = require("express");
const mongoose= require("mongoose");

mongoose.connect("mongodb://localhost:27017/NEWDATA");

const app=express();

app.get("/",function(req,res){
    res.send("welcome to mangodb")
})



app.listen(1000);
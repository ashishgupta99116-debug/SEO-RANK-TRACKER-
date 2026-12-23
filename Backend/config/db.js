import mongoose from "mongoose" ;
import express from "express" ;

import dotenv from "dotenv";
dotenv.config();

mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log("connected to mongodb")
    })
    .catch((err) =>{
        console.log("mongodb connection error : " , err); 
    }) ;

export default mongoose.connection ;
import express from "express" ;
import cors from "cors" ;
import "dotenv/config"
import authRouter from "./routes/authRoutes.js"
import "./config/db.js";

const app = express() ;

app.use(cors()) ;
app.use(express.json()) ;

app.get('/' , (req, res)=>{
    res.send("Server is running")
})

app.use("/api/auth" , authRouter) ;

const Port = process.env.PORT || 5000 ;

app.listen(Port, () => {
    console.log(`Server is running on port ${Port}`);
});
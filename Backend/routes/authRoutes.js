import express from "express" ;
import {register , login , getUser} from "../Contollers/authController.js"
import auth from "../middleware/auth.js"


const authRouter = express.Router() ;

authRouter.post('/register' , register) ;
authRouter.post('/login' , login) ;
authRouter.Router('/getuser' , auth , getUser) ;

export default  authRouter ;
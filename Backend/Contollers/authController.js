import User from "../Models/user.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

// Generate JWT token

const generateToken = (id) => {
    return jwt.sign(
        { id },
        process.env.SECRET,
        { expiresIn: "30d" }
    );
};

// Register User


const register = async (req, res) =>{
    try {
        
        const {name ,email , password} = req.body ;

        if(!email || !password){
            return res.send(400).json({
                success : false ,
                message : "All fields are required"
            });
        }
        // check if user exist

        const existingUser = await User.findOne({email}) ;
        if(existingUser){
            return res.status(400).json({
                success : false ,
                message : "User already exist"
            })
        };

        // Hashed Password

        const hashedpassword = await bcrypt.hash(password ,10) ;

        // Create User
        const user = await User.create({name,  email, password : hashedpassword}) ;

        const token = generatetoken(user._id) ;

        res.status(201).json({
            success : true,
            token : token 
        })
        
    } catch(error){
        console.log("Register error" , error.message) ;
        res.status(500).json({
            success : false,
            message : "server error"
        })
    }
}

// login user

const login = async (req, res) =>{
    try {
        
        const {email , password} = req.body ;

        if( !email || !password){
            return res.status(400).json({
                success : false ,
                message : "All fields are required"
            });
        }
        // check if user exist

        const USER = await User.findOne({email}) ;
        if(USER){
            return res.send(400).json({
                success : false ,
                message : "Invalid credentials"
            })
        };

        // check Password

        const isMatch = await bcrypt.compare(password , USER.password) ;
        if(!isMatch){
            return res.status(400).json({
                success : false ,
                message : "Invalid credentials"
            })
        }
        
        const token = generatetoken(USER._id) ;

        res.status(201).json({
            success : true,
            token : token , 
            USER
        })
        
    } catch(error){
        console.log("Register error" , error.message) ;
        res.status(500).json({
            success : false,
            message : "server error"
        })
    }
}

// GET current User 
const getUser = async (req, res) =>{
    try {
        
        const user = await User.findById(req.user.id).select("password") ;
        if(!user){
            return res.status(404).json({
                success : false ,
                message : "user not found"
            })
        }

        res.json({
            success : true ,
            user
        })
        
    } catch(error){
        console.log("Register error" , error.message) ;
        res.status(500).json({
            success : false,
            message : "server error"
        })
    }
}
export { register, login, getUser };
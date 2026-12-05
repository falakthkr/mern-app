import jwt from "jsonwebtoken";
import { config } from "dotenv";
config();


const SECRET_KEY = process.env.JWT_SECRET;

// check if the token is valide

function checkTokenValidity(token) {
    try{
        if(!token) return res.status(403).json({message : " No Token is Provided "});
        let decode  = jwt.verify(token, SECRET_KEY);
        if(!decode) return res.status(403).json({message  : "Token Is Invalid Or Expired"});
        req.userId = decode._id;
    }catch(error){
        return res.status(500).json({message : "Internal Server Error"});
    }
}
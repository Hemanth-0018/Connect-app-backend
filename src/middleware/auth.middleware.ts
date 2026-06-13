import {Request, Response,NextFunction} from "express";

import jwt from "jsonwebtoken";

interface JwtPayload{
    userId:string
}
export const protect=(
    req:Request,
    res:Response,
    next:NextFunction
)=>{
    try{
        const authHeader=
            req.headers.authorization;

        if(!authHeader){
            return res.status(401).json({
                success:false,
                message:"Unauthorized",
            })
        }
        if(!authHeader.startsWith("Bearer ")){
            return res.status(401).json({
            success: false,
            message:
            "Invalid Authorization Format",
        })
        }
        const token=authHeader.split(" ")[1];

        const decoded=jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET!
        )as JwtPayload;

        (req as any).user=decoded;

        next();

    }catch{
        return res.status(401).json({
            success:false,
            message:"Invalid Token",
        })
    }
}
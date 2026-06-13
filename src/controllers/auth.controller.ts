import { Request,Response } from "express";
import * as authService from "../services/auth.service"
import { success } from "zod";


export const register=async (
    req:Request,
    res:Response
)=>{
    const result= await authService.register(
        req.body
    );
    res.status(201).json({
        success:true,
        data:result,
    })
}

export const login=async(
    req:Request,
    res:Response
)=>{
    const result=await authService.login(
            req.body
        );
        res.status(200).json({
            success:true,
            data:result,
        })
}
export const refresh=async(
    req:Request,
    res:Response
)=>{
    const result=
        await authService.refresh(
            req.body.refreshToken
        );
    res.status(200).json({
        success:true,
        data:result,
    })
}

export const logout=async(
    req:Request,
    res:Response
)=>{
    const result=
        await authService.logout(
            req.body.refreshToken
        );
        res.status(200).json({
            success:true,
            data:result,
        })
}

export const getCurrentUser=
    async(req:Request,res:Response)=>{
        res.json({
            success:true,
            user:(req as any).user,
        })
    }
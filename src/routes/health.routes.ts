import {Router} from "express"
import User from "../model/user.model"
const router=Router()

router.get("/",(req,res)=>{
    res.json({
        "success":true,
        "message":"Server is running"
    })
})
router.get("/test-db",async(req,res)=>{
    const usersCount=await User.countDocuments();
    res.json({
        success: true,
        usersCount,
    })
})
export default router;
import {Schema,model}from "mongoose"
import { IUser } from "../interfaces/user"
const usermodel= new Schema<IUser>({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true
    },
    avatar:{
        type:String,
        default:""
    },
    bio:{
        type:String,
        default:""
    },
    status:{
        type:String,
        default:"Available"
    },
    isOnline:{
        type:Boolean,
        default:false
    },
    lastSeen:{
        type:Date,
        default:Date.now
    }
},{timestamps:true})



export default model<IUser>("User",usermodel)
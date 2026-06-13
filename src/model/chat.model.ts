import {Schema,model}from "mongoose";
import { IChat } from "../interfaces/chat";
const chatSchema=new Schema<IChat>({
    type:{
        type:String,
        enum:["private","group"],
        default:"private",
        required:true
    },
    participants:[
        {
            type:Schema.Types.ObjectId,
            ref:"User",
            required:true
        }
    ],
    lastMessage:{
        type:Schema.Types.ObjectId,
        ref:"Message"
    }
},{timestamps:true})
chatSchema.index({
    participants:1,
})


export default model("Chat",chatSchema)
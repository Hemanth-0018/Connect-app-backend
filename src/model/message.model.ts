import {Schema,model} from "mongoose"
import { IMessage } from "../interfaces/message";

const messageSchema=new Schema<IMessage>({
    sender:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    chat:{
        type:Schema.Types.ObjectId,
        ref:"Chat",
        required:true
    },
    content:{
        type:String,
        required:true
    },
    type:{
        type:String,
        enum:["text","image","file","ai"],
        default:"text"
    },
    seenBy:[
        {
            type:Schema.Types.ObjectId,
            ref:"User"
        }
    ]
},{
    timestamps:true
})

//Indexing 
messageSchema.index({
    chat:1,
    createdAt:-1
})
export default model("Message",messageSchema);
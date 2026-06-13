import {Schema,model}from "mongoose"

import { IGroup } from "../interfaces/groups"

const groupSchema= new Schema<IGroup>({
    name:{
        type: String,
        required: true,
        trim: true,
    },
    admin:{
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    members:[{
        type: Schema.Types.ObjectId,
        ref: "User",
    }],
    avatar:{
         type: String,
            default: "",
    }
})
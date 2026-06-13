import {Types ,Document} from "mongoose"
export interface IChat extends Document{
    type:"private"| "group";
    participants:Types.ObjectId[]
    lastMessage?: Types.ObjectId;
    createdAt?:Date;
    updatedAt?:Date;
}
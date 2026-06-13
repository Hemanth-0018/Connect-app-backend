import { Document,Types } from "mongoose";

export interface INotification extends Document{
    user:Types.ObjectId;
    title:string;
    message:string;
    isRead:boolean;
    createdAt:Date;
    updatedAt:Date;
}
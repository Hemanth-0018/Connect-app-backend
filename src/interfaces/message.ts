import {Types}from "mongoose"

export interface IMessage{
    _id?:Types.ObjectId;
    sender:Types.ObjectId;
    chat:Types.ObjectId;
    content:String;
    type:"text"|"image"|"file"|"ai";
    seenBy:Types.ObjectId[];
    createdAt?:Date;
    updatedAt?:Date;
}
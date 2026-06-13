import {Schema, model} from "mongoose"

const refreshTokenSchema = new Schema({
    user:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    token:{
        type:String,
        required:true,
    }
},{
    timestamps:true,
})

export default model(
    "RefreshToken",
    refreshTokenSchema
)
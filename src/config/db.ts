import mongoose from "mongoose";
export const connectDB=async()=>{
    try{
        const uri = process.env.MONGO_URI;
        await mongoose.connect(`${uri}`,{
            serverSelectionTimeoutMS:5000
        })
        console.log("MongoDB Connected");
    }
    catch(error){
        console.error(error);
        process.exit(1)
    }
}
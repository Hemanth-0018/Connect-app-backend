import app from "./app";
import dotenv from "dotenv"
import { connectDB } from "./config/db";
import { connect } from "node:http2";
dotenv.config();
const PORT = process.env.PORT || 5000;

// app.get("/",(req,res)=>{
//     res.send("Hi")
// })

const startServer = async()=>{
    await connectDB()
    app.listen(PORT,()=>{
    console.log(`server is running at http://localhost:${PORT}`)
})
}

startServer();


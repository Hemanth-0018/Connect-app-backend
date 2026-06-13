import express from "express";
import healthRoutes from "./routes/health.routes"
import helmet from "helmet";
import cors from "cors"
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import { errorHandler } from "./middleware/error.middleware";
import authRoutes from "./routes/auth.routes"
const app=express()

//Helmet is used to protect the header details
app.use(helmet())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
const limiter=
    rateLimit({
        windowMs:15*60*1000,
        max:100,
        message:{
            success:false,
            message:"Limit is reached"
        }
    })


app.use(morgan("dev"))
app.use(express.json());
app.use(limiter)
app.use(errorHandler)
app.use("/api/health",healthRoutes);
app.use("/api/auth",authRoutes);
export default app;
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import UserRoutes from './routes/User.js';
import FoodRoutes from './routes/Food.js';

dotenv.config();

// Initialize Express app
const app=express();
const PORT=process.env.PORT || 8080;

// Middleware
app.use(cors({origin:"http://localhost:3000", credentials:true}));
app.use(express.json({limit:'50mb'}));
app.use(express.urlencoded({extended:true})); // for form data

// Import Routes
app.use("/api/user/", UserRoutes);
app.use("/api/food/", FoodRoutes);


// error handler
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Something went wrong";
  return res.status(status).json({
    success: false,
    status,
    message,
  });
});

app.get("/",async(req,res)=>{
    res.status(200).json({message:"Server is running successfully"});
})


// Database Connection
const connectDB = () => {
  mongoose.set("strictQuery", true);
  mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => console.log("Connected to MongoDB successfully"))
    .catch((err) => {
      console.error("failed to connect with mongo");
      console.error(err);
    });
};

// Start the server
const startServer=async()=>{
    try{
        connectDB();
        app.listen(PORT,()=>{
            console.log(`Server is running on port ${PORT}`);
        })
    }catch(error){
        console.error("Error starting the server:", error);
    }
}

startServer();


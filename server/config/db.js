import mongoose from 'mongoose';

const connectDB = async () => {
    const MONGOURL = process.env.MONGO_URL; 

    try {
        await mongoose.connect(MONGOURL);
        console.log("Database connected successfully");
    } catch (err) {
        console.error("Database connection failed:", err.message);
        process.exit(1); 
    }
};

export default connectDB;

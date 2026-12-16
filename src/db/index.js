
import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
    try {
        console.log("Connecting to MongoDB...");

        const connectionInstance = await mongoose.connect(
            `${process.env.MONGODB_URI}/${DB_NAME}`,
            {
                serverSelectionTimeoutMS: 10000
            }
        );

        console.log(
            `MongoDB connected successfully! Host: ${connectionInstance.connection.host}`
        );

        return connectionInstance;

    } catch (error) {
        console.error("MongoDB connection failed!");
        console.error("Error:", error.message);
        throw error;
    }
};

export default connectDB;

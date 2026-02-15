import mongoose from "mongoose";
import dns from "dns";
import dotenv from "dotenv";
dotenv.config();

const connectDB = async () => {
  try {
    if (
      typeof process.env.MONGO_URL === "string" &&
      process.env.MONGO_URL.startsWith("mongodb+srv://")
    ) {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
    }
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDb connection established");
  } catch (error) {
    console.log("❌ Error connecting to mongoDB:", {
      message: error?.message,
      code: error?.code,
      syscall: error?.syscall,
      hostname: error?.hostname,
    });
  }
};

export default connectDB;

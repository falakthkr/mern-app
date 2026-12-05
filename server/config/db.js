import mongoose from "mongoose";
import { config } from "dotenv";
config();

const DB_CONNECTION_STRING = "mongodb://localhost:27017/mern-app";

const connectDB = async () => {
  return await mongoose.connect(DB_CONNECTION_STRING);
};

export default connectDB;

import { config } from "dotenv";
import connectDB from "./config/db.js";
import app from "./app.js";

config();

const PORT = process.env.PORT || 5000;

try {
  await connectDB().then(function () {
    console.log("database connected .. ");
  });
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
} catch (error) {
  console.error("Failed to connect to the database:", error);
  process.exitCode = 1;
}

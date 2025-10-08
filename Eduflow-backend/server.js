import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
import { app } from "./app.js";
import connectDB from "./utils/db.js";
import { createServer } from "http";
import setupSocket from "./socket.js";

// Load environment variables
dotenv.config();

// Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_SECRET_KEY,
});

// Create HTTP server
const server = createServer(app);

// Setup Socket.IO
setupSocket(server);

// Connect to database
connectDB();

// Start server
const PORT = process.env.PORT || 8000;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
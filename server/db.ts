import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongoServer: MongoMemoryServer | null = null;

export async function connectDB() {
  try {
    let uri = process.env.MONGODB_URI;

    // If no MongoDB URI is provided, use in-memory MongoDB for development
    if (!uri) {
      console.log("📦 Starting in-memory MongoDB server...");
      mongoServer = await MongoMemoryServer.create();
      uri = mongoServer.getUri();
      console.log("✅ In-memory MongoDB server started");
    }

    await mongoose.connect(uri);
    console.log(`✅ Connected to MongoDB${!process.env.MONGODB_URI ? " (in-memory)" : ""}`);
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1);
  }
}

export async function disconnectDB() {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
}

export default mongoose;

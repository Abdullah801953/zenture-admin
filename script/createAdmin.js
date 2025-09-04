import mongoose from "mongoose";
import bcrypt from "bcrypt";
import 'dotenv/config.js';
import adminModel from "../models/adminModel.js";

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const hashedPassword = await bcrypt.hash("Admin@123", 10);

    const admin = new adminModel({
      email: "admin@gmail.com",
      password: hashedPassword,
      otp: "123"
    });

    await admin.save();
    console.log("✅ Admin created successfully");
    mongoose.disconnect();
  } catch (error) {
    console.error("❌ Error creating admin:", error);
  }
};

createAdmin();

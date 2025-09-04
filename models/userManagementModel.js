import mongoose from "mongoose";

const userManagementSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ["Admin", "Vendor", "User"], default: "User" },
  status: { type: String, enum: ["Active", "Inactive"], default: "Active" }
}, { timestamps: true });

const UserManagement = mongoose.models.UserManagement || mongoose.model("UserManagement", userManagementSchema);
export default UserManagement;
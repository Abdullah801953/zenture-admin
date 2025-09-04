import mongoose from "mongoose";

const permissionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  permissions: { type: String, required: true },
  status: { type: String, enum: ["Active", "Inactive"], default: "Active" }
}, { timestamps: true });

const Permission = mongoose.models.Permission || mongoose.model("Permission", permissionSchema);
export default Permission;

import mongoose from "mongoose";

const vendorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  generatedId: { type: String, required: true, unique: true },
  photoUrl: { type: String }
});

export default mongoose.model("Vendor", vendorSchema);

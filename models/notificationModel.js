import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  userImage: { type: String }, 
  rating: { type: Number, min: 0, max: 5 },
  message: { type: String, required: true },
}, { timestamps: true });

const Notification = mongoose.models.Notification || mongoose.model("Notification", notificationSchema);
export default Notification;

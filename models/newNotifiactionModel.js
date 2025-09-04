import mongoose from "mongoose";

const newnotificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    targetAudience: { type: String, required: true },
    scheduleType: { type: String, enum: ["now", "later"], default: "now" },
    scheduleDate: { type: Date },
  },
  { timestamps: true }
);

const newnotificationModel =
  mongoose.models.newNotification ||
  mongoose.model("newNotification", newnotificationSchema);

export default newnotificationModel;

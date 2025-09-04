import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    customer: { type: String, required: true },
    bookingId: { type: String, required: true, unique: true },
    service: { type: String, required: true },
    dateTime: { type: Date, required: true },
    location: { type: String, required: true },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

const bookingModel =
  mongoose.models.Booking || mongoose.model("Booking", bookingSchema);

export default bookingModel;

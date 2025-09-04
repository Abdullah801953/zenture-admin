import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  customer: { type: String, required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ["Paid", "Unpaid"], default: "Unpaid" },
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Payment", paymentSchema);

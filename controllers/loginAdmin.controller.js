import adminModel from "../models/adminModel.js";
import bcrypt from "bcrypt";
import { createToken } from "../utils/createToken.js";

export const loginAdmin = async (req, res) => {
  const { email, password, otp } = req.body;
  try {
    const admin = await adminModel.findOne({ email });

    if (!admin) {
      return res.json({ success: false, message: "Admin does not exist" });
    }

    // Compare plain password with hashed password in DB
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    // (Optional) OTP check
    if (otp && otp !== admin.otp) {
      return res.json({ success: false, message: "Invalid OTP" });
    }

    const token = createToken(admin._id);
    res.json({ success: true, token });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error logging in" });
  }
};

export const logoutAdmin = async (req, res) => {
  try {
    res.clearCookie("token");

    return res.json({
      success: true,
      message: "Admin logged out successfully",
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "Error logging out",
    });
  }
};

import bcrypt from "bcryptjs";
import Admin from "../models/adminModel.js";

export const updateAccount = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    let updateData = { name, email };

    if (password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(password, salt);
    }

    const admin = await Admin.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json({ success: true, admin });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

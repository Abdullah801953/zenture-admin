import userModel from "../models/userModel.js";

const createUser = async (req, res) => {
  try {
    const { name, service, mobileNumber, email, gst, pan, address } = req.body;

    if (!name || !service || !mobileNumber || !email) {
      return res.json({ success: false, message: "Required fields missing" });
    }

    const user = new userModel({
      name,
      service,
      mobileNumber,
      email,
      gst,
      pan,
      address,
    });

    await user.save();

    res.json({ success: true, data: user });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error creating client" });
  }
};

export {createUser}
import UserManagement from "../models/userManagementModel.js";

// Get all users
const getUsersManagement = async (req, res) => {
  try {
    const users = await UserManagement.find();
    res.json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create new user
const createUserManagement = async (req, res) => {
  try {
    const { name, email, role, status } = req.body;

    const user = new UserManagement({ name, email, role, status });
    await user.save();

    res.status(201).json({ success: true, message: "User created successfully", user });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Update User Management
const updateUserManagement = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ success: false, message: "User ID is required" });
    }

    const updatedUser = await UserManagement.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete user
const deleteUserManagement = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await UserManagement.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export  { getUsersManagement,createUserManagement,updateUserManagement,deleteUserManagement };

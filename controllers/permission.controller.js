import Permission from "../models/permissionModel.js";

// Get all permissions
export const getPermissions = async (req, res) => {
  try {
    const permissions = await Permission.find();
    res.json({ success: true, permissions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create permission
export const createPermission = async (req, res) => {
  try {
    const { name, email, permissions, status } = req.body;
    const newPermission = new Permission({ name, email, permissions, status });
    await newPermission.save();
    res.status(201).json({ success: true, message: "Permission created", permission: newPermission });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Update permission
export const updatePermission = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedPermission = await Permission.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });

    if (!updatedPermission) {
      return res.status(404).json({ success: false, message: "Permission not found" });
    }

    res.json({ success: true, message: "Permission updated", permission: updatedPermission });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Delete permission
export const deletePermission = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedPermission = await Permission.findByIdAndDelete(id);

    if (!deletedPermission) {
      return res.status(404).json({ success: false, message: "Permission not found" });
    }

    res.json({ success: true, message: "Permission deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

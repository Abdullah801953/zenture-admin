import Member from "../models/mamberModel.js";

// Get all members
const getMembers = async (req, res) => {
  try {
    const members = await Member.find();
    res.json({ success: true, members });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create member
const createMember = async (req, res) => {
  try {
    const { name, email, role, status } = req.body;
    const member = new Member({ name, email, role, status });
    await member.save();
    res.status(201).json({ success: true, message: "Member created", member });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Update member
const updateMember = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedMember = await Member.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });

    if (!updatedMember) {
      return res.status(404).json({ success: false, message: "Member not found" });
    }

    res.json({ success: true, message: "Member updated", member: updatedMember });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Delete member
const deleteMember = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedMember = await Member.findByIdAndDelete(id);

    if (!deletedMember) {
      return res.status(404).json({ success: false, message: "Member not found" });
    }

    res.json({ success: true, message: "Member deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export { getMembers, createMember, updateMember, deleteMember };
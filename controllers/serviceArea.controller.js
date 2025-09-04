import serviceAreaModel from "../models/serviceAreaModel.js";

// POST: Add new service area
export const createServiceArea = async (req, res) => {
  try {
    const { city, zones } = req.body;

    if (!city || !zones) {
      return res.json({ success: false, message: "City and zones are required" });
    }

    const newArea = new serviceAreaModel({ city, zones });
    await newArea.save();

    res.json({ success: true, data: newArea });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error creating service area" });
  }
};

// GET: Get all service areas
export const getServiceAreas = async (req, res) => {
  try {
    const areas = await serviceAreaModel.find().sort({ createdAt: -1 });
    res.json({ success: true, data: areas });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error fetching service areas" });
  }
};

// PUT: Update service area by ID
export const updateServiceArea = async (req, res) => {
  try {
    const { id } = req.params;
    const { city, zones } = req.body;

    const updatedArea = await serviceAreaModel.findByIdAndUpdate(
      id,
      { city, zones },
      { new: true }
    );

    if (!updatedArea) {
      return res.json({ success: false, message: "Service area not found" });
    }

    res.json({ success: true, data: updatedArea });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error updating service area" });
  }
};

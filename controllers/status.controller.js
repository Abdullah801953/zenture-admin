import statusModel from '../models/statusModel.js';

const getStatus = async (req, res) => {
  try {
    const status = await statusModel.findOne();
    if (!status) {
      return res.json({ message: "No status found", status: {} });
    }
    res.json(status);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateStatus = async (req, res) => {
  try {
    let status = await statusModel.findOne(); 

    if (!status) {
      status = new status(req.body);
      await status.save();
      return res.json({ message: "Status created", status });
    }

    Object.assign(status, req.body);
    await status.save();

    res.json({ message: "Status updated", status });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createStatus = async (req, res) => {
  try {
    const {
      vendorRequests,
      activeVendors,
      slowMovingProducts,
      dailyOrder,
      totalVendors,
      totalListedBrands,
      totalCustomers,
      totalListedService,
      fastMovingProduct,
    } = req.body;

    const status = new statusModel({   
      vendorRequests,
      activeVendors,
      slowMovingProducts,
      dailyOrder,
      totalVendors,
      totalListedBrands,
      totalCustomers,
      totalListedService,
      fastMovingProduct,
    });

    await status.save();

    res.status(201).json({
      message: "Status created successfully",
      status,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating status",
      error: error.message,
    });
  }
};

export { getStatus, updateStatus,createStatus };
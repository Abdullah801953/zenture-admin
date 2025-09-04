import mongoose from 'mongoose';

const statusSchema = new mongoose.Schema({
  vendorRequests: Number,
  activeVendors: Number,
  slowMovingProducts: Number,
  dailyOrder: {
    count: Number,
    trend: String
  },
  totalVendors: Number,
  totalListedBrands: Number,
  totalCustomers: Number,
  totalListedService: Number,
  fastMovingProduct: Number
});

const statusModel=mongoose.models.Status || mongoose.model('Status', statusSchema);
export default statusModel;
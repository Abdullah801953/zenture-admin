import express from "express";
import { createVendor, getVendors, updateVendor, deleteVendor } from "../controllers/vendorController.js";

const vendorAssignrouter = express.Router();

vendorAssignrouter.post("/", createVendor);
vendorAssignrouter.get("/", getVendors);
vendorAssignrouter.put("/:id", updateVendor);
vendorAssignrouter.delete("/:id", deleteVendor);

export default vendorAssignrouter;

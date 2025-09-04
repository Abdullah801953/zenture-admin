import express from "express";
import {
  createServiceArea,
  getServiceAreas,
  updateServiceArea,
} from "../controllers/serviceArea.controller.js";

const serviceAreaRouter = express.Router();

serviceAreaRouter.post("/", createServiceArea);  
serviceAreaRouter.get("/", getServiceAreas);    
serviceAreaRouter.put("/:id", updateServiceArea); 

export default serviceAreaRouter;

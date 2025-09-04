import express from "express";
import { getStatus, updateStatus,createStatus } from "../controllers/status.controller.js";

const statusRouter = express.Router();

statusRouter.get("/get-status", getStatus);
statusRouter.put("/update-status", updateStatus);
statusRouter.post("/create-status", createStatus);

export default statusRouter;

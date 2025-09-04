import express from "express";
import { createNotification } from "../controllers/newNotification.controller.js";

const notificationRouter = express.Router();

notificationRouter.post("/", createNotification);   

export default notificationRouter;

import express from "express";
import { getNotifications, createNotification } from "../controllers/notificationController.js";

const router = express.Router();

router.get("/get-notifications", getNotifications);
router.post("/create-notification", createNotification);

export default router;

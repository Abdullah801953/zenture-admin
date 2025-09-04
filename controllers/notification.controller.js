import Notification from "../models/notificationModel.js";

// Get all notifications
const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 });
    res.json({ success: true, notifications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create notification
const createNotification = async (req, res) => {
  try {
    const { userName, rating, message } = req.body;
    let userImage = "";

    if (req.file) {
      userImage = `/uploads/${req.file.filename}`;
    }

    const newNotification = new Notification({
      userName,
      userImage,
      rating,
      message,
    });

    await newNotification.save();

    res.status(201).json({
      success: true,
      message: "Notification created",
      notification: newNotification,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export {getNotifications,createNotification}
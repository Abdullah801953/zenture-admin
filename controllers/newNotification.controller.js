import notificationModel from "../models/newNotifiactionModel.js";

// POST: Create notification
export const createNotification = async (req, res) => {
  try {
    const { title, message, targetAudience, scheduleType, scheduleDate, scheduleTime } = req.body;

    if (!title || !message || !targetAudience) {
      return res.json({ success: false, message: "All fields are required" });
    }

    let finalDate = null;
    if (scheduleType === "later" && scheduleDate && scheduleTime) {
      finalDate = new Date(`${scheduleDate}T${scheduleTime}`);
    }

    const newNotification = new notificationModel({
      title,
      message,
      targetAudience,
      scheduleType,
      scheduleDate: finalDate,
    });

    await newNotification.save();

    res.json({ success: true, data: newNotification });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error creating notification" });
  }
};

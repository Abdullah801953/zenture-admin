import bookingModel from "../models/bookingModel.js";

// POST: create booking
export const createBooking = async (req, res) => {
  try {
    const { customer, bookingId, service, dateTime, location, status } = req.body;

    if (!customer || !bookingId || !service || !dateTime || !location) {
      return res.json({ success: false, message: "Required fields missing" });
    }

    const booking = new bookingModel({
      customer,
      bookingId,
      service,
      dateTime,
      location,
      status,
    });

    await booking.save();

    res.json({ success: true, data: booking });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error creating booking" });
  }
};

// GET: get all bookings
export const getBookings = async (req, res) => {
  try {
    const bookings = await bookingModel.find().sort({ createdAt: -1 });
    res.json({ success: true, data: bookings });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error fetching bookings" });
  }
};

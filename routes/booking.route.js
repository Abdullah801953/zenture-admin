import express from "express";
import { createBooking, getBookings } from "../controllers/booking.controller.js";

const bookingRouter = express.Router();

bookingRouter.post("/", createBooking);   
bookingRouter.get("/", getBookings);     

export default bookingRouter;

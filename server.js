import express from "express";
import cors from "cors";
import {connectDb} from './lib/db.js';
import 'dotenv/config.js'
import adminRouter from "./routes/admin.route.js";
import userRouter from "./routes/user.route.js";
import statusRouter from "./routes/status.route.js";
import ManagementRouter from "./routes/userManagement.route.js";
import memberRouter from "./routes/member.route.js";
import bookingRouter from "./routes/booking.route.js";
import serviceAreaRouter from "./routes/serviceArea.route.js";
import newnotificationRouter from "./routes/newNotification.route.js";
import notificationRoutes from "./routes/newNotification.route.js";
import permissionRoutes from "./routes/permission.route.js";
import accountRoutes from "./routes/accountRoutes.js";





const app = express();
const port = 3000;

app.use(express.json()); 
app.use(cors());


// db connection
connectDb();

// api endpoints
app.use("/api/admin",adminRouter);
app.use("/api/user",userRouter);
app.use("/api/status",statusRouter);
app.use("/api/user-management",ManagementRouter);
app.use("/api/members", memberRouter);
app.use("/api/permissions", permissionRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/bookings", bookingRouter);
app.use("/api/service-areas", serviceAreaRouter);
app.use("/api/newnotifications", newnotificationRouter);
app.use("/api/vendor-assign",)
app.use("/api/account", accountRoutes);


app.get("/", (req, res) => {
  res.send("API Working");
}); 


app.listen(port, () => {
  console.log(`Server Started on http://localhost:${port}`);
});

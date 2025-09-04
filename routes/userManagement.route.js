import express from "express";
import { getUsersManagement,createUserManagement,updateUserManagement,deleteUserManagement } from "../controllers/userManagement.controller.js";

const ManagementRouter = express.Router();

ManagementRouter.get("/get-users", getUsersManagement);
ManagementRouter.post("/create-user", createUserManagement);
ManagementRouter.put("/update-user/:id", updateUserManagement);
ManagementRouter.delete("/delete-user/:id", deleteUserManagement);

export default ManagementRouter;

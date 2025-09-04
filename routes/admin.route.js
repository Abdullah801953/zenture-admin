import express from "express";
import { loginAdmin,logoutAdmin } from "../controllers/loginAdmin.controller.js";

const adminRouter=express.Router();

adminRouter.post('/login',loginAdmin);
adminRouter.post('/logout',logoutAdmin);


export default adminRouter;
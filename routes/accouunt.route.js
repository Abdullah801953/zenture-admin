import express from "express";
import { updateAccount } from "../controllers/accountController.js";

const router = express.Router();

router.put("/:id", updateAccount);

export default router;

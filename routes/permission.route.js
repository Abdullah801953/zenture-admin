import express from "express";
import { getPermissions, createPermission, updatePermission, deletePermission } from "../controllers/permissionController.js";

const router = express.Router();

router.get("/get-permissions", getPermissions);
router.post("/create-permission", createPermission);
router.put("/update-permission/:id", updatePermission);
router.delete("/delete-permission/:id", deletePermission);

export default router;

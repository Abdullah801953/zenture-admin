import express from "express";
import { getMembers, createMember, updateMember, deleteMember } from "../controllers/member.controller.js";

const memberRouter = express.Router();

memberRouter.get("/get-members", getMembers);
memberRouter.post("/create-member", createMember);
memberRouter.put("/update-member/:id", updateMember);
memberRouter.delete("/delete-member/:id", deleteMember);

export default memberRouter;

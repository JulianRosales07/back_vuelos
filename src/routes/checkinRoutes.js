import { Router } from "express";
import { getCheckIns, createCheckIn, updateCheckIn, deleteCheckIn, getCheckInById } from "../controllers/checkinController.js";

const router = Router();

router.get("/", getCheckIns);
router.get("/:id", getCheckInById);
router.post("/", createCheckIn);
router.put("/:id", updateCheckIn);
router.delete("/:id", deleteCheckIn);

export default router;


import { Router } from "express";
import {
  getTiquetes, getTiqueteById, createTiquete, updateTiquete, deleteTiquete
} from "../controllers/tiquetesController.js";

const router = Router();

router.get("/", getTiquetes);
router.get("/:id", getTiqueteById);
router.post("/", createTiquete);
router.put("/:id", updateTiquete);
router.delete("/:id", deleteTiquete);

export default router;

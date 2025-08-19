import { Router } from "express";
import {
  getEquipajes, getEquipajeById, createEquipaje, updateEquipaje, deleteEquipaje
} from "../controllers/equipajeController.js";

const router = Router();

router.get("/", getEquipajes);
router.get("/:id", getEquipajeById);
router.post("/", createEquipaje);
router.put("/:id", updateEquipaje);
router.delete("/:id", deleteEquipaje);

export default router;

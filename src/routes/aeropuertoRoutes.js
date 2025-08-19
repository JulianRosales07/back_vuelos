import { Router } from "express";
import {
  getAeropuertos, getAeropuertoById, createAeropuerto, updateAeropuerto, deleteAeropuerto
} from "../controllers/aeropuertoController.js";

const router = Router();

router.get("/", getAeropuertos);
router.get("/:id", getAeropuertoById);
router.post("/", createAeropuerto);
router.put("/:id", updateAeropuerto);
router.delete("/:id", deleteAeropuerto);

export default router;

import { Router } from "express";
import {
  getVuelos,
  getVueloById,
  createVuelo,
  updateVuelo,
  deleteVuelo
} from "../controllers/vueloController.js";

const router = Router();

router.get("/", getVuelos);
router.get("/:id", getVueloById);
router.post("/", createVuelo);
router.put("/:id", updateVuelo);
router.delete("/:id", deleteVuelo);

export default router;

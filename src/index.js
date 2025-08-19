import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import usuarioRoutes from "./routes/usuarioRoutes.js";
import aeronaveRoutes from "./routes/aeronaveRoutes.js";
import rutasRoutes from "./routes/rutasRoutes.js";
import aeropuertoRoutes from "./routes/aeropuertoRoutes.js";
import equipajeRoutes from "./routes/equipajeRoutes.js";
import personalRoutes from "./routes/personalRoutes.js";
import tiquetesRoutes from "./routes/tiquetesRoutes.js";
import checkinRoutes from "./routes/checkinRoutes.js";
import vueloRoutes from "./routes/vueloRoutes.js";
import compraRoutes from "./routes/compraRoutes.js";


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Healthcheck
app.get("/", (_req, res) => res.json({ ok: true, service: "backend-vuelos" }));

// Rutas API
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/aeronaves", aeronaveRoutes);
app.use("/api/rutas", rutasRoutes);
app.use("/api/aeropuertos", aeropuertoRoutes);
app.use("/api/equipajes", equipajeRoutes);
app.use("/api/personal", personalRoutes);
app.use("/api/tiquetes", tiquetesRoutes);
app.use("/api/checkin", checkinRoutes);
app.use("/api/vuelos", vueloRoutes);
app.use("/api/compras", compraRoutes);


// Arranque
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

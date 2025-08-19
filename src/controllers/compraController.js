import { pool as db } from "../config/db.js";

// Obtener todas las compras
export const getCompras = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT c.*, v.origen, v.destino, v.fecha_salida, v.fecha_regreso
      FROM Compras c
      JOIN Vuelos v ON c.idVuelo = v.id
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener compra por ID
export const getCompraById = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Compras WHERE idCompra = ?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: "Compra no encontrada" });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Crear compra
export const createCompra = async (req, res) => {
  try {
    const { idVuelo, pasajeros, idUsuario } = req.body;

    // Obtener precio del vuelo
    const [vuelo] = await db.query("SELECT precio FROM Vuelos WHERE id = ?", [idVuelo]);
    if (vuelo.length === 0) return res.status(404).json({ message: "Vuelo no encontrado" });

    const precio_unitario = vuelo[0].precio;
    const precio_total = pasajeros * precio_unitario;

    const [result] = await db.query(
      "INSERT INTO Compras (idVuelo, pasajeros, precio_unitario, precio_total, idUsuario) VALUES (?, ?, ?, ?, ?)",
      [idVuelo, pasajeros, precio_unitario, precio_total, idUsuario || null]
    );

    res.json({ idCompra: result.insertId, idVuelo, pasajeros, precio_unitario, precio_total, idUsuario });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Actualizar compra
export const updateCompra = async (req, res) => {
  try {
    const { pasajeros } = req.body;

    // Recalcular precio con el vuelo
    const [compra] = await db.query("SELECT * FROM Compras WHERE idCompra = ?", [req.params.id]);
    if (compra.length === 0) return res.status(404).json({ message: "Compra no encontrada" });

    const idVuelo = compra[0].idVuelo;
    const [vuelo] = await db.query("SELECT precio FROM Vuelos WHERE id = ?", [idVuelo]);
    const precio_unitario = vuelo[0].precio;
    const precio_total = pasajeros * precio_unitario;

    await db.query("UPDATE Compras SET pasajeros=?, precio_unitario=?, precio_total=? WHERE idCompra=?",
      [pasajeros, precio_unitario, precio_total, req.params.id]);

    res.json({ idCompra: req.params.id, idVuelo, pasajeros, precio_unitario, precio_total });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Eliminar compra
export const deleteCompra = async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM Compras WHERE idCompra = ?", [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: "Compra no encontrada" });
    res.json({ message: "Compra eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

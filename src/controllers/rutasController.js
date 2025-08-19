import { pool } from "../config/db.js";

export const getRutas = async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Rutas");
    res.json(rows);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const getRutaById = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Rutas WHERE idRuta = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: "Ruta no encontrada" });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const createRuta = async (req, res) => {
  try {
    const { distanciaRuta, precioRuta, relacionAeronave, relacionUsuario } = req.body;
    const [result] = await pool.query(
      `INSERT INTO Rutas (distanciaRuta, precioRuta, relacionAeronave, relacionUsuario)
       VALUES (?, ?, ?, ?)`,
      [distanciaRuta, precioRuta, relacionAeronave, relacionUsuario]
    );
    res.status(201).json({ idRuta: result.insertId });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const updateRuta = async (req, res) => {
  try {
    const [result] = await pool.query("UPDATE Rutas SET ? WHERE idRuta = ?", [req.body, req.params.id]);
    res.json({ affectedRows: result.affectedRows });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const deleteRuta = async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM Rutas WHERE idRuta = ?", [req.params.id]);
    res.json({ affectedRows: result.affectedRows });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

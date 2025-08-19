import { pool } from "../config/db.js";

export const getTiquetes = async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Tiquetes");
    res.json(rows);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const getTiqueteById = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Tiquetes WHERE idTiquete = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: "Tiquete no encontrado" });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const createTiquete = async (req, res) => {
  try {
    const {
      idVuelo, idPasajero, idAsiento, fechaCompra,
      equipaje, claseVuelo, relacionAeronave, relacionUsuario
    } = req.body;

    const [result] = await pool.query(
      `INSERT INTO Tiquetes
      (idVuelo, idPasajero, idAsiento, fechaCompra, equipaje, claseVuelo, relacionAeronave, relacionUsuario)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [idVuelo, idPasajero, idAsiento, fechaCompra, equipaje, claseVuelo, relacionAeronave, relacionUsuario]
    );

    res.status(201).json({ idTiquete: result.insertId });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const updateTiquete = async (req, res) => {
  try {
    const [result] = await pool.query("UPDATE Tiquetes SET ? WHERE idTiquete = ?", [req.body, req.params.id]);
    res.json({ affectedRows: result.affectedRows });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const deleteTiquete = async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM Tiquetes WHERE idTiquete = ?", [req.params.id]);
    res.json({ affectedRows: result.affectedRows });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

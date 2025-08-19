import { pool } from "../config/db.js";

export const getAeronaves = async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Aeronave");
    res.json(rows);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const getAeronaveById = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Aeronave WHERE idAeronave = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: "Aeronave no encontrada" });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const createAeronave = async (req, res) => {
  try {
    const {
      certificadoAeronave, manualOperacion, nombreAeronave, tipoAeronave, capacidad,
      claseServicio, accesibilidadAeronave, entretenimientoAeronave, combustibleAeronave, relacionAeropuerto
    } = req.body;

    const [result] = await pool.query(
      `INSERT INTO Aeronave
      (certificadoAeronave, manualOperacion, nombreAeronave, tipoAeronave, capacidad,
       claseServicio, accesibilidadAeronave, entretenimientoAeronave, combustibleAeronave, relacionAeropuerto)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [certificadoAeronave, manualOperacion, nombreAeronave, tipoAeronave, capacidad,
       claseServicio, accesibilidadAeronave, entretenimientoAeronave, combustibleAeronave, relacionAeropuerto]
    );

    res.status(201).json({ idAeronave: result.insertId });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const updateAeronave = async (req, res) => {
  try {
    const [result] = await pool.query("UPDATE Aeronave SET ? WHERE idAeronave = ?", [req.body, req.params.id]);
    res.json({ affectedRows: result.affectedRows });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const deleteAeronave = async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM Aeronave WHERE idAeronave = ?", [req.params.id]);
    res.json({ affectedRows: result.affectedRows });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

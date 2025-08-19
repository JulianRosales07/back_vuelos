import { pool } from "../config/db.js";

export const getAeropuertos = async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Aeropuerto");
    res.json(rows);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const getAeropuertoById = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Aeropuerto WHERE idAeropuerto = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: "Aeropuerto no encontrado" });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const createAeropuerto = async (req, res) => {
  try {
    const {
      nombreAeropuerto, codigoAeropuerto, ciudadAeropuerto, tipoAeropuerto,
      estadoPistas, balancePeso, equipamientoEmergencia, chequeoSistemas,
      relacionRuta1, relacionRuta2
    } = req.body;

    const [result] = await pool.query(
      `INSERT INTO Aeropuerto
      (nombreAeropuerto, codigoAeropuerto, ciudadAeropuerto, tipoAeropuerto,
       estadoPistas, balancePeso, equipamientoEmergencia, chequeoSistemas,
       relacionRuta1, relacionRuta2)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [nombreAeropuerto, codigoAeropuerto, ciudadAeropuerto, tipoAeropuerto,
       estadoPistas, balancePeso, equipamientoEmergencia, chequeoSistemas,
       relacionRuta1, relacionRuta2]
    );

    res.status(201).json({ idAeropuerto: result.insertId });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const updateAeropuerto = async (req, res) => {
  try {
    const [result] = await pool.query("UPDATE Aeropuerto SET ? WHERE idAeropuerto = ?", [req.body, req.params.id]);
    res.json({ affectedRows: result.affectedRows });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const deleteAeropuerto = async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM Aeropuerto WHERE idAeropuerto = ?", [req.params.id]);
    res.json({ affectedRows: result.affectedRows });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

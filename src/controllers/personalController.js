import { pool } from "../config/db.js";

export const getPersonal = async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Personal");
    res.json(rows);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const getPersonalById = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Personal WHERE idPersonal = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: "Personal no encontrado" });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const createPersonal = async (req, res) => {
  try {
    const { nombres, identificacion, cargo, relacionAeronave } = req.body;
    const [result] = await pool.query(
      `INSERT INTO Personal (nombres, identificacion, cargo, relacionAeronave)
       VALUES (?, ?, ?, ?)`,
      [nombres, identificacion, cargo, relacionAeronave]
    );
    res.status(201).json({ idPersonal: result.insertId });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const updatePersonal = async (req, res) => {
  try {
    const [result] = await pool.query("UPDATE Personal SET ? WHERE idPersonal = ?", [req.body, req.params.id]);
    res.json({ affectedRows: result.affectedRows });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const deletePersonal = async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM Personal WHERE idPersonal = ?", [req.params.id]);
    res.json({ affectedRows: result.affectedRows });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

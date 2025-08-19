import { pool } from "../config/db.js";

export const getEquipajes = async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Equipaje");
    res.json(rows);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const getEquipajeById = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Equipaje WHERE idEquipaje = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: "Equipaje no encontrado" });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const createEquipaje = async (req, res) => {
  try {
    const { pesoEquipaje, cantidadEquipaje, relacionUsuario } = req.body;
    const [result] = await pool.query(
      `INSERT INTO Equipaje (pesoEquipaje, cantidadEquipaje, relacionUsuario)
       VALUES (?, ?, ?)`,
      [pesoEquipaje, cantidadEquipaje, relacionUsuario]
    );
    res.status(201).json({ idEquipaje: result.insertId });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const updateEquipaje = async (req, res) => {
  try {
    const [result] = await pool.query("UPDATE Equipaje SET ? WHERE idEquipaje = ?", [req.body, req.params.id]);
    res.json({ affectedRows: result.affectedRows });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const deleteEquipaje = async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM Equipaje WHERE idEquipaje = ?", [req.params.id]);
    res.json({ affectedRows: result.affectedRows });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

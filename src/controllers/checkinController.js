import { pool } from "../config/db.js";

// Obtener todos los check-ins
export const getCheckIns = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM CheckIn");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener los check-ins", error });
  }
};

// Crear un check-in
export const createCheckIn = async (req, res) => {
  try {
    const { asientoAsignado, estado, relacionTiquete, relacionUsuario } = req.body;
    const [result] = await pool.query(
      "INSERT INTO CheckIn (asientoAsignado, estado, relacionTiquete, relacionUsuario) VALUES (?, ?, ?, ?)",
      [asientoAsignado, estado, relacionTiquete, relacionUsuario]
    );
    res.json({ id: result.insertId, asientoAsignado, estado, relacionTiquete, relacionUsuario });
  } catch (error) {
    res.status(500).json({ message: "Error al crear el check-in", error });
  }
};

// Actualizar un check-in
export const updateCheckIn = async (req, res) => {
  try {
    const { id } = req.params;
    const { asientoAsignado, estado } = req.body;
    await pool.query(
      "UPDATE CheckIn SET asientoAsignado = ?, estado = ? WHERE idCheckIn = ?",
      [asientoAsignado, estado, id]
    );
    res.json({ message: "Check-in actualizado correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar el check-in", error });
  }
};

// Eliminar un check-in
export const deleteCheckIn = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM CheckIn WHERE idCheckIn = ?", [id]);
    res.json({ message: "Check-in eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar el check-in", error });
  }
};

// Obtener un check-in por ID
export const getCheckInById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query("SELECT * FROM CheckIn WHERE idCheckIn = ?", [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ message: "Check-in no encontrado" });
    }
    
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener el check-in", error });
  }
};

import { pool } from "../config/db.js";

// Obtener todos los vuelos
export const getVuelos = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Vuelos");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener vuelo por ID
export const getVueloById = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Vuelos WHERE id = ?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: "Vuelo no encontrado" });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Crear vuelo
export const createVuelo = async (req, res) => {
  try {
    const { origen, destino, fecha_salida, fecha_regreso, precio, capacidad, relacion_aeronave } = req.body;
    const [result] = await pool.query(
      "INSERT INTO Vuelos (origen, destino, fecha_salida, fecha_regreso, precio, capacidad, relacion_aeronave) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [origen, destino, fecha_salida, fecha_regreso, precio, capacidad, relacion_aeronave]
    );
    res.json({ id: result.insertId, ...req.body });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Actualizar vuelo
export const updateVuelo = async (req, res) => {
  try {
    const { origen, destino, fecha_salida, fecha_regreso, precio, capacidad, estado, relacion_aeronave } = req.body;
    const [result] = await pool.query(
      "UPDATE Vuelos SET origen=?, destino=?, fecha_salida=?, fecha_regreso=?, precio=?, capacidad=?, estado=?, relacion_aeronave=? WHERE id=?",
      [origen, destino, fecha_salida, fecha_regreso, precio, capacidad, estado, relacion_aeronave, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: "Vuelo no encontrado" });
    res.json({ id: req.params.id, ...req.body });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Eliminar vuelo
export const deleteVuelo = async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM Vuelos WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: "Vuelo no encontrado" });
    res.json({ message: "Vuelo eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

import { pool } from "../config/db.js";

export const getUsuarios = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Usuario");
    res.json(rows);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const getUsuarioById = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Usuario WHERE idUsuario = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const createUsuario = async (req, res) => {
  try {
    const {
      nombreUsuario, correoUsuario, contraseniaUsuario, tipoIdentificacion,
      identificacionUsuario, celularUsuario, paisUsuario, fechaNacimiento, rolUsuario
    } = req.body;

    const [result] = await pool.query(
      `INSERT INTO Usuario
      (nombreUsuario, correoUsuario, contraseniaUsuario, tipoIdentificacion, identificacionUsuario,
       celularUsuario, paisUsuario, fechaNacimiento, rolUsuario)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [nombreUsuario, correoUsuario, contraseniaUsuario, tipoIdentificacion, identificacionUsuario,
       celularUsuario, paisUsuario, fechaNacimiento, rolUsuario]
    );

    res.status(201).json({ idUsuario: result.insertId });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const updateUsuario = async (req, res) => {
  try {
    const [result] = await pool.query("UPDATE Usuario SET ? WHERE idUsuario = ?", [req.body, req.params.id]);
    res.json({ affectedRows: result.affectedRows });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

export const deleteUsuario = async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM Usuario WHERE idUsuario = ?", [req.params.id]);
    res.json({ affectedRows: result.affectedRows });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

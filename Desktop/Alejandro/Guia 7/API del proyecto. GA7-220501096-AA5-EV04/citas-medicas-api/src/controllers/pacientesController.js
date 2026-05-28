const db = require('../config/db');

// GET /api/pacientes
const getAll = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM pacientes ORDER BY id_paciente DESC');
    res.json({ success: true, total: rows.length, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al obtener pacientes', error: error.message });
  }
};

// GET /api/pacientes/:id
const getById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM pacientes WHERE id_paciente = ?', [req.params.id]);
    if (rows.length === 0)
      return res.status(404).json({ success: false, message: 'Paciente no encontrado' });
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al obtener paciente', error: error.message });
  }
};

// POST /api/pacientes
const create = async (req, res) => {
  const { nombre, apellido, documento, telefono, correo } = req.body;
  if (!nombre || !apellido || !documento)
    return res.status(400).json({ success: false, message: 'Campos requeridos: nombre, apellido, documento' });
  try {
    const [result] = await db.query(
      'INSERT INTO pacientes (nombre, apellido, documento, telefono, correo) VALUES (?, ?, ?, ?, ?)',
      [nombre, apellido, documento, telefono || null, correo || null]
    );
    res.status(201).json({ success: true, message: 'Paciente creado exitosamente', id_paciente: result.insertId });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY')
      return res.status(409).json({ success: false, message: 'El documento ya está registrado' });
    res.status(500).json({ success: false, message: 'Error al crear paciente', error: error.message });
  }
};

// PUT /api/pacientes/:id
const update = async (req, res) => {
  const { nombre, apellido, documento, telefono, correo } = req.body;
  try {
    const [result] = await db.query(
      'UPDATE pacientes SET nombre=?, apellido=?, documento=?, telefono=?, correo=? WHERE id_paciente=?',
      [nombre, apellido, documento, telefono || null, correo || null, req.params.id]
    );
    if (result.affectedRows === 0)
      return res.status(404).json({ success: false, message: 'Paciente no encontrado' });
    res.json({ success: true, message: 'Paciente actualizado exitosamente' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al actualizar paciente', error: error.message });
  }
};

// DELETE /api/pacientes/:id
const remove = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM pacientes WHERE id_paciente = ?', [req.params.id]);
    if (result.affectedRows === 0)
      return res.status(404).json({ success: false, message: 'Paciente no encontrado' });
    res.json({ success: true, message: 'Paciente eliminado exitosamente' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al eliminar paciente', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
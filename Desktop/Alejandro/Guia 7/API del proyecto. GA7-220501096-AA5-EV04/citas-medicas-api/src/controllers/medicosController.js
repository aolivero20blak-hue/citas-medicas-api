const db = require('../config/db');

// GET /api/medicos
const getAll = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM medicos ORDER BY id_medico DESC');
    res.json({ success: true, total: rows.length, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al obtener médicos', error: error.message });
  }
};

// GET /api/medicos/:id
const getById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM medicos WHERE id_medico = ?', [req.params.id]);
    if (rows.length === 0)
      return res.status(404).json({ success: false, message: 'Médico no encontrado' });
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al obtener médico', error: error.message });
  }
};

// POST /api/medicos
const create = async (req, res) => {
  const { nombre, telefono, correo, id_especialidad } = req.body;
  if (!nombre)
    return res.status(400).json({ success: false, message: 'Campo requerido: nombre' });
  try {
    const [result] = await db.query(
      'INSERT INTO medicos (nombre, telefono, correo, id_especialidad) VALUES (?, ?, ?, ?)',
      [nombre, telefono || null, correo || null, id_especialidad || null]
    );
    res.status(201).json({ success: true, message: 'Médico creado exitosamente', id_medico: result.insertId });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al crear médico', error: error.message });
  }
};

// PUT /api/medicos/:id
const update = async (req, res) => {
  const { nombre, telefono, correo, id_especialidad } = req.body;
  try {
    const [result] = await db.query(
      'UPDATE medicos SET nombre=?, telefono=?, correo=?, id_especialidad=? WHERE id_medico=?',
      [nombre, telefono || null, correo || null, id_especialidad || null, req.params.id]
    );
    if (result.affectedRows === 0)
      return res.status(404).json({ success: false, message: 'Médico no encontrado' });
    res.json({ success: true, message: 'Médico actualizado exitosamente' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al actualizar médico', error: error.message });
  }
};

// DELETE /api/medicos/:id
const remove = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM medicos WHERE id_medico = ?', [req.params.id]);
    if (result.affectedRows === 0)
      return res.status(404).json({ success: false, message: 'Médico no encontrado' });
    res.json({ success: true, message: 'Médico eliminado exitosamente' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al eliminar médico', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
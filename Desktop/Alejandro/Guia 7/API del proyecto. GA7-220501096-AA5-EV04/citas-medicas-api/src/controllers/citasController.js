const db = require('../config/db');

const SELECT_CITA = `
  SELECT
    c.id_cita, c.fecha, c.hora, c.estado, c.id_consultorio,
    p.id_paciente, p.nombre AS paciente_nombre, p.apellido AS paciente_apellido,
    m.id_medico, m.nombre AS medico_nombre, m.correo AS medico_correo
  FROM citas c
  JOIN pacientes p ON c.id_paciente = p.id_paciente
  JOIN medicos   m ON c.id_medico   = m.id_medico
`;

const getAll = async (req, res) => {
  try {
    const [rows] = await db.query(`${SELECT_CITA} ORDER BY c.fecha DESC, c.hora DESC`);
    res.json({ success: true, total: rows.length, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al obtener citas', error: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const [rows] = await db.query(`${SELECT_CITA} WHERE c.id_cita = ?`, [req.params.id]);
    if (rows.length === 0)
      return res.status(404).json({ success: false, message: 'Cita no encontrada' });
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al obtener cita', error: error.message });
  }
};

const create = async (req, res) => {
  const { id_paciente, id_medico, fecha, hora, estado, id_consultorio } = req.body;
  if (!id_paciente || !id_medico || !fecha || !hora)
    return res.status(400).json({ success: false, message: 'Campos requeridos: id_paciente, id_medico, fecha, hora' });
  try {
    const [result] = await db.query(
      'INSERT INTO citas (id_paciente, id_medico, fecha, hora, estado, id_consultorio) VALUES (?, ?, ?, ?, ?, ?)',
      [id_paciente, id_medico, fecha, hora, estado || 'pendiente', id_consultorio || null]
    );
    res.status(201).json({ success: true, message: 'Cita agendada exitosamente', id_cita: result.insertId });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al agendar cita', error: error.message });
  }
};

const update = async (req, res) => {
  const { id_paciente, id_medico, fecha, hora, estado, id_consultorio } = req.body;
  try {
    const [result] = await db.query(
      'UPDATE citas SET id_paciente=?, id_medico=?, fecha=?, hora=?, estado=?, id_consultorio=? WHERE id_cita=?',
      [id_paciente, id_medico, fecha, hora, estado || 'pendiente', id_consultorio || null, req.params.id]
    );
    if (result.affectedRows === 0)
      return res.status(404).json({ success: false, message: 'Cita no encontrada' });
    res.json({ success: true, message: 'Cita actualizada exitosamente' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al actualizar cita', error: error.message });
  }
};

const updateEstado = async (req, res) => {
  const { estado } = req.body;
  if (!estado)
    return res.status(400).json({ success: false, message: 'Campo requerido: estado' });
  try {
    const [result] = await db.query('UPDATE citas SET estado=? WHERE id_cita=?', [estado, req.params.id]);
    if (result.affectedRows === 0)
      return res.status(404).json({ success: false, message: 'Cita no encontrada' });
    res.json({ success: true, message: `Estado actualizado a "${estado}"` });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al actualizar estado', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM citas WHERE id_cita = ?', [req.params.id]);
    if (result.affectedRows === 0)
      return res.status(404).json({ success: false, message: 'Cita no encontrada' });
    res.json({ success: true, message: 'Cita eliminada exitosamente' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al eliminar cita', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, updateEstado, remove };
require('dotenv').config();
const express = require('express');
const cors    = require('cors');

const pacientesRoutes = require('./routes/pacientesRoutes');
const medicosRoutes   = require('./routes/medicosRoutes');
const citasRoutes     = require('./routes/citasRoutes');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middlewares ────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Rutas ──────────────────────────────────────────────────
app.use('/api/pacientes', pacientesRoutes);
app.use('/api/medicos',   medicosRoutes);
app.use('/api/citas',     citasRoutes);

// ── Ruta raíz (bienvenida / health check) ─────────────────
app.get('/', (req, res) => {
  res.json({
    message: '🏥 API de Agendamiento de Citas Médicas',
    version: '1.0.0',
    endpoints: {
      pacientes: '/api/pacientes',
      medicos:   '/api/medicos',
      citas:     '/api/citas',
    },
  });
});

// ── Manejo de rutas no encontradas ────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Ruta no encontrada' });
});

// ── Inicio del servidor ───────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

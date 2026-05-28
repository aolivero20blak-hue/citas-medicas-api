-- ============================================================
--  BASE DE DATOS: Sistema de Agendamiento de Citas Médicas
--  Proyecto SENA - GA7-220501096-AA5-EV04
-- ============================================================

CREATE DATABASE IF NOT EXISTS citas_medicas
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE citas_medicas;

-- ------------------------------------------------------------
-- TABLA: pacientes
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS pacientes (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  nombre        VARCHAR(100) NOT NULL,
  apellido      VARCHAR(100) NOT NULL,
  email         VARCHAR(150) UNIQUE NOT NULL,
  telefono      VARCHAR(20),
  fecha_nacimiento DATE,
  documento     VARCHAR(20) UNIQUE NOT NULL,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- TABLA: medicos
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS medicos (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  nombre        VARCHAR(100) NOT NULL,
  apellido      VARCHAR(100) NOT NULL,
  especialidad  VARCHAR(100) NOT NULL,
  email         VARCHAR(150) UNIQUE NOT NULL,
  telefono      VARCHAR(20),
  registro_medico VARCHAR(30) UNIQUE NOT NULL,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- TABLA: citas
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS citas (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  paciente_id   INT NOT NULL,
  medico_id     INT NOT NULL,
  fecha_hora    DATETIME NOT NULL,
  motivo        TEXT,
  estado        ENUM('pendiente','confirmada','cancelada','completada') DEFAULT 'pendiente',
  observaciones TEXT,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (paciente_id) REFERENCES pacientes(id) ON DELETE CASCADE,
  FOREIGN KEY (medico_id)   REFERENCES medicos(id)   ON DELETE CASCADE
);

-- ------------------------------------------------------------
-- DATOS DE PRUEBA
-- ------------------------------------------------------------
INSERT INTO pacientes (nombre, apellido, email, telefono, fecha_nacimiento, documento) VALUES
  ('Carlos',  'Ramírez',  'carlos.ramirez@email.com',  '3101234567', '1990-05-15', '1023456789'),
  ('María',   'González', 'maria.gonzalez@email.com',  '3209876543', '1985-08-22', '1034567890'),
  ('Andrés',  'Martínez', 'andres.martinez@email.com', '3156789012', '1995-03-10', '1045678901');

INSERT INTO medicos (nombre, apellido, especialidad, email, telefono, registro_medico) VALUES
  ('Laura',   'Pérez',    'Medicina General',  'laura.perez@clinica.com',    '3112345678', 'RM-001'),
  ('Roberto', 'Torres',   'Cardiología',       'roberto.torres@clinica.com', '3223456789', 'RM-002'),
  ('Sofía',   'Herrera',  'Pediatría',         'sofia.herrera@clinica.com',  '3134567890', 'RM-003');

INSERT INTO citas (paciente_id, medico_id, fecha_hora, motivo, estado) VALUES
  (1, 1, '2025-05-10 09:00:00', 'Control general',          'confirmada'),
  (2, 2, '2025-05-11 10:30:00', 'Dolor en el pecho',        'pendiente'),
  (3, 3, '2025-05-12 14:00:00', 'Revisión pediátrica',      'completada'),
  (1, 2, '2025-05-15 08:00:00', 'Seguimiento cardiológico', 'pendiente');

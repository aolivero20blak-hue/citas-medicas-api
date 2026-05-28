# 🏥 API de Agendamiento de Citas Médicas

**Proyecto SENA — Evidencia GA7-220501096-AA5-EV04**

API REST desarrollada con **Node.js + Express + MySQL** para gestionar pacientes, médicos y citas médicas.

---

## 🛠️ Requisitos previos

- Node.js v18 o superior → https://nodejs.org
- MySQL 8.0 o superior → https://dev.mysql.com/downloads/
- Postman → https://www.postman.com/downloads/

---

## 🚀 Instalación paso a paso

### 1. Clonar o descomprimir el proyecto
```bash
cd citas-medicas-api
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
```bash
# Copia el archivo de ejemplo
copy .env.example .env        # Windows
cp .env.example .env           # Mac / Linux

# Edita .env con tus credenciales de MySQL
```

### 4. Crear la base de datos
Abre MySQL Workbench o la terminal de MySQL y ejecuta:
```bash
mysql -u root -p < database/schema.sql
```
O copia y pega el contenido de `database/schema.sql` en MySQL Workbench.

### 5. Iniciar el servidor
```bash
# Modo desarrollo (recarga automática)
npm run dev

# Modo producción
npm start
```

El servidor arranca en: **http://localhost:3000**

---

## 📋 Endpoints disponibles

### 👤 Pacientes — `/api/pacientes`

| Método | URL                    | Descripción              |
|--------|------------------------|--------------------------|
| GET    | /api/pacientes         | Listar todos             |
| GET    | /api/pacientes/:id     | Obtener por ID           |
| POST   | /api/pacientes         | Crear paciente           |
| PUT    | /api/pacientes/:id     | Actualizar paciente      |
| DELETE | /api/pacientes/:id     | Eliminar paciente        |

**Body para POST/PUT:**
```json
{
  "nombre": "Carlos",
  "apellido": "Ramírez",
  "email": "carlos@email.com",
  "telefono": "3101234567",
  "fecha_nacimiento": "1990-05-15",
  "documento": "1023456789"
}
```

---

### 👨‍⚕️ Médicos — `/api/medicos`

| Método | URL                  | Descripción          |
|--------|----------------------|----------------------|
| GET    | /api/medicos         | Listar todos         |
| GET    | /api/medicos/:id     | Obtener por ID       |
| POST   | /api/medicos         | Crear médico         |
| PUT    | /api/medicos/:id     | Actualizar médico    |
| DELETE | /api/medicos/:id     | Eliminar médico      |

**Body para POST/PUT:**
```json
{
  "nombre": "Laura",
  "apellido": "Pérez",
  "especialidad": "Medicina General",
  "email": "laura@clinica.com",
  "telefono": "3112345678",
  "registro_medico": "RM-001"
}
```

---

### 📅 Citas — `/api/citas`

| Método | URL                        | Descripción                  |
|--------|----------------------------|------------------------------|
| GET    | /api/citas                 | Listar todas                 |
| GET    | /api/citas/:id             | Obtener por ID               |
| POST   | /api/citas                 | Agendar cita                 |
| PUT    | /api/citas/:id             | Actualizar cita              |
| PATCH  | /api/citas/:id/estado      | Cambiar estado               |
| DELETE | /api/citas/:id             | Eliminar cita                |

**Body para POST/PUT:**
```json
{
  "paciente_id": 1,
  "medico_id": 1,
  "fecha_hora": "2025-06-01 10:00:00",
  "motivo": "Control general",
  "estado": "pendiente"
}
```

**Body para PATCH /estado:**
```json
{
  "estado": "confirmada"
}
```
> Estados válidos: `pendiente` | `confirmada` | `cancelada` | `completada`

---

## 🧪 Pruebas en Postman

1. Abre Postman
2. Crea una nueva colección llamada **"Citas Médicas API"**
3. Para cada endpoint configura:
   - **Method**: GET / POST / PUT / PATCH / DELETE
   - **URL**: `http://localhost:3000/api/...`
   - **Headers**: `Content-Type: application/json`
   - **Body**: raw → JSON (para POST, PUT, PATCH)

---

## 📁 Estructura del proyecto

```
citas-medicas-api/
├── database/
│   └── schema.sql          ← Script SQL (tablas + datos de prueba)
├── src/
│   ├── config/
│   │   └── db.js           ← Conexión a MySQL
│   ├── controllers/
│   │   ├── pacientesController.js
│   │   ├── medicosController.js
│   │   └── citasController.js
│   ├── routes/
│   │   ├── pacientesRoutes.js
│   │   ├── medicosRoutes.js
│   │   └── citasRoutes.js
│   └── app.js              ← Entrada principal
├── .env.example
├── package.json
└── README.md
```

---

*Desarrollado para la evidencia GA7-220501096-AA5-EV04 — SENA*

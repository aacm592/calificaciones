import express from 'express';
import cors from 'cors';
import { initDB, db } from './db';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

initDB();

app.get('/api/status', (req, res) => {
  res.json({ status: '✅ API del Sistema de Calificaciones en línea' });
});

// ==========================================
// CONTROLADORES DE GRUPOS
// ==========================================

app.get('/api/grupos', (req, res) => {
  try {
    const stmt = db.prepare('SELECT id_grupo, nombre_grupo, fecha_registro FROM grupos ORDER BY id_grupo ASC');
    const rows = stmt.all();
    res.json(rows);
  } catch (err: any) {
    console.error('Error al consultar grupos:', err.message);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

app.post('/api/grupos', (req, res) => {
  const { nombre_grupo } = req.body;

  if (!nombre_grupo || nombre_grupo.trim() === '') {
    return res.status(400).json({ error: 'El nombre del grupo es obligatorio' });
  }

  try {
    const stmt = db.prepare('INSERT INTO grupos (nombre_grupo) VALUES (?)');
    const result = stmt.run(nombre_grupo.trim());
    
    // El módulo nativo devuelve el ID insertado en 'lastInsertRowid'
    res.status(201).json({
      id_grupo: result.lastInsertRowid,
      nombre_grupo: nombre_grupo.trim()
    });
  } catch (err: any) {
    console.error('Error al insertar grupo:', err.message);
    res.status(500).json({ error: 'Error al registrar el grupo en la base de datos' });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Servidor backend ejecutándose en http://localhost:${PORT}`);
});
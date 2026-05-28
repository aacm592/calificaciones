import { DatabaseSync } from 'node:sqlite';
import path from 'path';

// Conexión nativa de Node.js a SQLite
const dbPath = path.resolve(__dirname, '../concurso.sqlite');
export const db = new DatabaseSync(dbPath);

export const initDB = () => {
  // Tabla 1: Registro de Grupos Musicales
  db.exec(`
    CREATE TABLE IF NOT EXISTS grupos (
      id_grupo INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre_grupo TEXT NOT NULL,
      fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Tabla 2: Registro de Calificaciones por Jurado
  db.exec(`
    CREATE TABLE IF NOT EXISTS calificaciones (
      id_calificacion INTEGER PRIMARY KEY AUTOINCREMENT,
      id_grupo INTEGER NOT NULL,
      id_jurado TEXT NOT NULL,
      
      afinacion INTEGER DEFAULT 0,
      armonia INTEGER DEFAULT 0,
      calidad_vocal INTEGER DEFAULT 0,
      coordinacion INTEGER DEFAULT 0,
      dominio_tecnico INTEGER DEFAULT 0,
      
      dominio_escenario INTEGER DEFAULT 0,
      expresividad INTEGER DEFAULT 0,
      conexion_publico INTEGER DEFAULT 0,
      presencia_escenica INTEGER DEFAULT 0,
      
      vestimenta INTEGER DEFAULT 0,
      cuerpo_baile INTEGER DEFAULT 0,
      participacion_barra INTEGER DEFAULT 0,
      
      identidad_cultural INTEGER DEFAULT 0,
      originalidad_propuesta INTEGER DEFAULT 0,
      
      total INTEGER DEFAULT 0,
      FOREIGN KEY (id_grupo) REFERENCES grupos(id_grupo)
    )
  `);
  
  console.log('✅ Base de datos SQLite (Nativa de Node.js) inicializada correctamente.');
};
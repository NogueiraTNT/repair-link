import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function sqliteConnection() {
  return new Promise((resolve, reject) => {
    const dbPath = path.resolve(__dirname, '..', '..', 'database.sqlite');

    const database = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        console.error('Erro ao conectar ao SQLite:', err.message);
        reject(err);
      } else {
        console.log('Conectado ao banco de dados SQLite com sucesso.');
        resolve(database);
      }
    });
  });
}

export default sqliteConnection;

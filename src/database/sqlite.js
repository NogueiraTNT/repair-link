const sqlite3 = require('sqlite3');
const path = require('path');

function sqliteConnection() {
  return new Promise((resolve, reject) => {
    const dbPath = path.resolve(__dirname, '..', '..', 'database.sqlite');

    const database = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        console.error('Erro ao conectar ao SQLite:', err.message);
        reject(err); // Rejeita a promise em caso de erro
      } else {
        console.log('Conectado ao banco de dados SQLite com sucesso.');
        resolve(database); // Resolve a promise com o objeto do banco de dados
      }
    });
  });
}

module.exports = sqliteConnection;

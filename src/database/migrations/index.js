const sqliteConnection = require('../sqlite');

const createUsersTable = `
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome VARCHAR(100) NOT NULL,
        sobrenome VARCHAR(100),
        email VARCHAR(100) NOT NULL UNIQUE,
        senha VARCHAR(100) NOT NULL,
        cpf CHAR(11) UNIQUE,
        telefone VARCHAR(20),
        celular VARCHAR(20),
        cep CHAR(8),
        rua VARCHAR(100),
        numero VARCHAR(10),
        bairro VARCHAR(100),
        cidade VARCHAR(100),
        estado CHAR(2),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
`;

const createClientsTable = `
    CREATE TABLE IF NOT EXISTS clients (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome VARCHAR(100) NOT NULL,
        sobrenome VARCHAR(100),
        email VARCHAR(100) UNIQUE,
        senha VARCHAR(100),
        cpf CHAR(11) UNIQUE,
        telefone VARCHAR(20),
        celular VARCHAR(20),
        cep CHAR(8),
        rua VARCHAR(100),
        numero VARCHAR(10),
        bairro VARCHAR(100),
        cidade VARCHAR(100),
        estado CHAR(2),
        user_id INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE SET NULL
    );
`;

const createServicesTable = `
    CREATE TABLE IF NOT EXISTS services (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome VARCHAR(100) NOT NULL,
        descricao VARCHAR(100),
        preco DECIMAL(10, 2) NOT NULL,
        user_id INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE SET NULL
    );
`;

const createProductsTable = `
    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        code VARCHAR(50),
        nome VARCHAR(100) NOT NULL,
        descricao VARCHAR(255),
        preco_compra DECIMAL(10, 2) NOT NULL,
        preco_venda DECIMAL(10, 2) NOT NULL,
        estoque INTEGER NOT NULL,
        min_estoque INTEGER NOT NULL,
        status VARCHAR(20) NOT NULL,
        user_id INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE SET NULL
    );
`;

const createOrdersTable = `
    CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        start_date TIMESTAMP,
        end_date TIMESTAMP,
        garantia INTEGER,
        description VARCHAR(255),
        defeito VARCHAR(255),
        observacoes VARCHAR(255),
        laudo VARCHAR(255),
        status TEXT CHECK(status IN ('ATIVO', 'EM_ANDAMENTO', 'CONCLUIDO', 'CANCELADO')) NOT NULL DEFAULT 'ATIVO',
        user_id INTEGER,
        client_id INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE SET NULL,
        FOREIGN KEY (client_id) REFERENCES clients (id) ON DELETE SET NULL
    );
`;

const createOrderAccessDataTable = `
    CREATE TABLE IF NOT EXISTS order_access_data (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER,
        tipo TEXT CHECK(tipo IN ('PIN', 'PASSWORD', 'PATTERN')) NOT NULL,
        valor_encrypted VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE
    );
`;

const createOrderServicesTable = `
    CREATE TABLE IF NOT EXISTS order_services (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER,
        service_id INTEGER,
        quantidade INTEGER NOT NULL,
        preco_unitario DECIMAL(10, 2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE,
        FOREIGN KEY (service_id) REFERENCES services (id) ON DELETE CASCADE
    );
`;

const createOrderProductsTable = `
    CREATE TABLE IF NOT EXISTS order_products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER,
        product_id INTEGER,
        quantidade INTEGER NOT NULL,
        preco_unitario DECIMAL(10, 2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE,
        FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE
    );
`;

async function migrateRun() {
  const db = await sqliteConnection();

  try {
    await db.exec('PRAGMA foreign_keys = ON');

    const schema = [
      createUsersTable,
      createClientsTable,
      createServicesTable,
      createProductsTable,
      createOrdersTable,
      createOrderAccessDataTable,
      createOrderServicesTable,
      createOrderProductsTable,
    ].join('');

    await new Promise((resolve, reject) => {
      db.exec(schema, (err) => {
        if (err) {
          console.error('Erro ao executar migração:', err);
          reject(err);
        } else {
          console.log('Migração executada com sucesso.');
          resolve();
        }
      });
    });
  } catch (error) {
    console.error('Falha na operação de migração:', error);
  } finally {
    if (db) {
      db.close((err) => {
        if (err) {
          console.error('Erro ao fechar o banco de dados:', err.message);
        } else {
          console.log('Conexão com o banco de dados fechada.');
        }
      });
    }
  }
}

migrateRun();

import sqliteConnection from '../database/sqlite.js';
import { hash } from 'bcryptjs';

class ClientsController {
  async create(req, res) {
    const {
      nome,
      sobrenome,
      email,
      senha,
      cpf,
      telefone,
      celular,
      cep,
      rua,
      numero,
      bairro,
      cidade,
      estado,
      user_id,
    } = req.body;
    const db = await sqliteConnection();

    const checkUserExists = await new Promise((resolve, reject) => {
      db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
    if (checkUserExists) {
      return res.status(400).json({ message: 'Email ja cadastrado.' });
    }

    const checkCpfExists = await new Promise((resolve, reject) => {
      db.get('SELECT * FROM users WHERE cpf = ?', [cpf], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
    if (checkCpfExists) {
      return res.status(400).json({ message: 'CPF ja cadastrado.' });
    }
    const hashedPassword = await hash(senha, 8);

    const client = await db.run(
      `INSERT INTO clients (nome, sobrenome, email, senha, cpf, telefone, celular, cep, rua, numero, bairro, cidade, estado, user_id)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        nome,
        sobrenome,
        email,
        hashedPassword,
        cpf,
        telefone,
        celular,
        cep,
        rua,
        numero,
        bairro,
        cidade,
        estado,
        user_id,
      ],
    );
    return res.status(200).json({
      message: 'Cliente criado com sucesso.',
      clientId: client.lastID,
    });
  }

  async index(req, res) {
    // Listar todos
    const db = await sqliteConnection();
    const clients = await db.all('SELECT * FROM clients');
    return res.status(200).json(clients);
  }

  async show(req, res) {
    const { id } = req.params;
    const db = await sqliteConnection();
    const client = await db.get('SELECT * FROM clients WHERE id = ?', [id]);
    return res.status(200).json(client);
  }

  async update(req, res) {
    const { id } = req.params;
    const {
      nome,
      sobrenome,
      email,
      senha,
      cpf,
      telefone,
      celular,
      cep,
      rua,
      numero,
      bairro,
      cidade,
      estado,
      user_id,
    } = req.body;
    const db = await sqliteConnection();
    const client = await db.run(
      `
      UPDATE clients SET nome = ?, sobrenome = ?, email = ?, senha = ?, cpf = ?, telefone = ?, celular = ?, cep = ?, rua = ?, numero = ?, bairro = ?, cidade = ?, estado = ?, user_id = ? WHERE id = ?
    `,
      [
        nome,
        sobrenome,
        email,
        senha,
        cpf,
        telefone,
        celular,
        cep,
        rua,
        numero,
        bairro,
        cidade,
        estado,
        user_id,
        id,
      ],
    );
    return res.status(200).json({
      message: 'Cliente atualizado com sucesso.',
    });
  }

  async delete(req, res) {
    const { id } = req.params;
    const db = await sqliteConnection();

    try {
      await db.run('DELETE FROM clients WHERE id = ?', [id]);
      return res.status(200).json({ message: 'Cliente deletado com sucesso.' });
    } catch (error) {
      if (error.code === 'SQLITE_CONSTRAINT') {
        return res.status(400).json({ message: 'Erro ao deletar o cliente.' });
      }
    }
  }
}

export default ClientsController;

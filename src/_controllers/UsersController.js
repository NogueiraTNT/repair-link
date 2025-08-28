import sqliteConnection from '../database/sqlite.js';
import { hash } from 'bcryptjs';

class UsersController {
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

    const user = await db.run(
      `INSERT INTO users (nome, sobrenome, email, senha, cpf, telefone, celular, cep, rua, numero, bairro, cidade, estado)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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
      ],
    );

    if (user) {
      return res.status(201).json({ message: 'Usuário criado com sucesso.' });
    } else {
      return res.status(500).json({ message: 'Erro ao criar usuário.' });
    }
  }

  async index(req, res) {
    const db = await sqliteConnection();
    const users = await db.all('SELECT * FROM users');

    // Adicione esta linha para depuração
    console.log('Usuários encontrados no banco:', users);

    return res.status(200).json(users);
  }

  async show(req, res) {
    const { id } = req.params;
    const db = await sqliteConnection();
    const user = await db.get('SELECT * FROM users WHERE id = ?', [id]);
    return res.status(200).json(user);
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
    } = req.body;
    const db = await sqliteConnection();
    const user = await db.run(
      `UPDATE users SET nome = ?, sobrenome = ?, email = ?, senha = ?, cpf = ?, telefone = ?, celular = ?, cep = ?, rua = ?, numero = ?, bairro = ?, cidade = ?, estado = ? WHERE id = ?`,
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
        id,
      ],
    );
    return res.status(200).json({ message: 'Usuário atualizado com sucesso.' });
  }

  async delete(req, res) {
    const { id } = req.params;
    const db = await sqliteConnection();
    try {
      const user = await db.run('DELETE FROM users WHERE id = ?', [id]);
      return res.status(200).json({ message: 'Usuário deletado com sucesso.' });
    } catch (error) {
      if (error.code === 'SQLITE_CONSTRAINT') {
        return res.status(400).json({
          message:
            'Não é possível deletar o usuário, pois ele está associado a uma ou mais ordens de serviço.',
        });
      }
    }
  }
}

export default UsersController;

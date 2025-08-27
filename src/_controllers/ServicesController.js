const sqliteConnection = require('../database/sqlite');

class ServicesController {
  async create(req, res) {
    const { nome, descricao, preco, user_id } = req.body;
    const db = await sqliteConnection();

    const service = await db.run(
      `INSERT INTO services (nome, descricao, preco, user_id) VALUES (?, ?, ?, ?)`,
      [nome, descricao, preco, user_id],
    );

    if (service) {
      return res.status(200).json({ message: 'Serviço criado com sucesso.' });
    } else {
      return res.status(400).json({ message: 'Erro ao criar o serviço.' });
    }
  }

  async index(req, res) {
    const db = await sqliteConnection();
    const services = await db.all('SELECT * FROM services');
    return res.status(200).json(services);
  }

  async show(req, res) {
    const { id } = req.params;
    const db = await sqliteConnection();
    const service = await db.get('SELECT * FROM services WHERE id = ?', [id]);
    return res.status(200).json(service);
  }

  async update(req, res) {
    const { id } = req.params;
    const { nome, descricao, preco, user_id } = req.body;
    const db = await sqliteConnection();
    const service = await db.run(
      `UPDATE services SET nome = ?, descricao = ?, preco = ?, user_id = ? WHERE id = ?`,
      [nome, descricao, preco, user_id, id],
    );
    if (service) {
      return res
        .status(200)
        .json({ message: 'Serviço atualizado com sucesso.' });
    } else {
      return res.status(400).json({ message: 'Erro ao atualizar o serviço.' });
    }
  }

  async delete(req, res) {
    const { id } = req.params;
    const db = await sqliteConnection();

    try {
      await db.run('DELETE FROM services WHERE id = ?', [id]);
      return res.status(200).json({ message: 'Serviço deletado com sucesso.' });
    } catch (error) {
      if (error.code === 'SQLITE_CONSTRAINT') {
        return res.status(400).json({ message: 'Erro ao deletar o serviço.' });
      }
    }
  }
}

module.exports = ServicesController;

const sqliteConnection = require('../database/sqlite');

class OrdersAccessDataController {
  async create(req, res) {
    const { order_id, tipo, valor_encrypted } = req.body;
    const db = await sqliteConnection();
    const orderAccessData = await db.run(
      `INSERT INTO order_access_data (order_id, tipo, valor_encrypted) VALUES (?, ?, ?)`,
      [order_id, tipo, valor_encrypted],
    );
    if (orderAccessData) {
      return res
        .status(200)
        .json({ message: 'Ordem de acesso criada com sucesso.' });
    } else {
      return res
        .status(400)
        .json({ message: 'Erro ao criar a ordem de acesso.' });
    }
  }

  async index(req, res) {
    const db = await sqliteConnection();
    const orderAccessData = await db.all('SELECT * FROM order_access_data');
    return res.status(200).json(orderAccessData);
  }

  async show(req, res) {
    const { id } = req.params;
    const db = await sqliteConnection();
    const orderAccessData = await db.get(
      'SELECT * FROM order_access_data WHERE id = ?',
      [id],
    );
    return res.status(200).json(orderAccessData);
  }

  async update(req, res) {
    const { id } = req.params;
    const { order_id, tipo, valor_encrypted } = req.body;
    const db = await sqliteConnection();
    const orderAccessData = await db.run(
      `UPDATE order_access_data SET order_id = ?, tipo = ?, valor_encrypted = ? WHERE id = ?`,
      [order_id, tipo, valor_encrypted, id],
    );
    if (orderAccessData) {
      return res
        .status(200)
        .json({ message: 'Ordem de acesso atualizada com sucesso.' });
    } else {
      return res
        .status(400)
        .json({ message: 'Erro ao atualizar a ordem de acesso.' });
    }
  }

  async delete(req, res) {
    const { id } = req.params;
    const db = await sqliteConnection();
    try {
      await db.run('DELETE FROM order_access_data WHERE id = ?', [id]);
      return res
        .status(200)
        .json({ message: 'Ordem de acesso deletada com sucesso.' });
    } catch (error) {
      if (error.code === 'SQLITE_CONSTRAINT') {
        return res
          .status(400)
          .json({ message: 'Erro ao deletar a ordem de acesso.' });
      }
    }
  }
}

module.exports = OrdersAccessDataController;

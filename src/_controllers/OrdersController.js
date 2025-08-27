const sqliteConnection = require('../database/sqlite');

class OrdersController {
  async create(req, res) {
    const {
      start_date,
      end_date,
      garantia,
      description,
      defeito,
      observacoes,
      laudo,
      status,
      user_id,
      client_id,
    } = req.body;
    const db = await sqliteConnection();

    const order = await db.run(
      `INSERT INTO orders (start_date, end_date, garantia, description, defeito, observacoes, laudo, status, user_id, client_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        start_date,
        end_date,
        garantia,
        description,
        defeito,
        observacoes,
        laudo,
        status,
        user_id,
        client_id,
      ],
    );

    if (order) {
      return res.status(200).json({ message: 'Pedido criado com sucesso.' });
    } else {
      return res.status(400).json({ message: 'Erro ao criar o pedido.' });
    }
  }

  async index(req, res) {
    const db = await sqliteConnection();
    const orders = await db.all('SELECT * FROM orders');
    return res.status(200).json(orders);
  }

  async show(req, res) {
    const { id } = req.params;
    const db = await sqliteConnection();
    const order = await db.get('SELECT * FROM orders WHERE id = ?', [id]);
    return res.status(200).json(order);
  }

  async update(req, res) {
    const { id } = req.params;
    const {
      start_date,
      end_date,
      garantia,
      description,
      defeito,
      observacoes,
      laudo,
      status,
      user_id,
      client_id,
    } = req.body;
    const db = await sqliteConnection();
    const order = await db.run(
      `UPDATE orders SET start_date = ?, end_date = ?, garantia = ?, description = ?, defeito = ?, observacoes = ?, laudo = ?, status = ?, user_id = ?, client_id = ? WHERE id = ?`,
      [
        start_date,
        end_date,
        garantia,
        description,
        defeito,
        observacoes,
        laudo,
        status,
        user_id,
        client_id,
        id,
      ],
    );
    if (order) {
      return res
        .status(200)
        .json({ message: 'Pedido atualizado com sucesso.' });
    } else {
      return res.status(400).json({ message: 'Erro ao atualizar o pedido.' });
    }
  }

  async delete(req, res) {
    const { id } = req.params;
    const db = await sqliteConnection();

    try {
      await db.run('DELETE FROM orders WHERE id = ?', [id]);
      return res.status(200).json({ message: 'Pedido deletado com sucesso.' });
    } catch (error) {
      if (error.code === 'SQLITE_CONSTRAINT') {
        return res.status(400).json({
          message: 'Não é possível deletar a orden.',
        });
      }
      return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
  }
}

module.exports = OrdersController;

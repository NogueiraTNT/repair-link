const sqliteConnection = require('../database/sqlite');

class OrderProductsController {
  async create(req, res) {
    const { order_id, product_id, quantidade, preco_unitario } = req.body;
    const db = await sqliteConnection();
    const orderProduct = await db.run(
      `INSERT INTO order_products (order_id, product_id, quantidade, preco_unitario) VALUES (?, ?, ?, ?)`,
      [order_id, product_id, quantidade, preco_unitario],
    );
    if (orderProduct) {
      return res
        .status(200)
        .json({ message: 'Ordem de produto criada com sucesso.' });
    } else {
      return res
        .status(400)
        .json({ message: 'Erro ao criar a ordem de produto.' });
    }
  }

  async index(req, res) {
    const db = await sqliteConnection();
    const orderProducts = await db.all('SELECT * FROM order_products');
    return res.status(200).json(orderProducts);
  }

  async show(req, res) {
    const { id } = req.params;
    const db = await sqliteConnection();
    const orderProduct = await db.get(
      'SELECT * FROM order_products WHERE id = ?',
      [id],
    );
    return res.status(200).json(orderProduct);
  }

  async update(req, res) {
    const { id } = req.params;
    const { order_id, product_id, quantidade, preco_unitario } = req.body;
    const db = await sqliteConnection();
    const orderProduct = await db.run(
      `UPDATE order_products SET order_id = ?, product_id = ?, quantidade = ?, preco_unitario = ? WHERE id = ?`,
      [order_id, product_id, quantidade, preco_unitario, id],
    );
    if (orderProduct) {
      return res
        .status(200)
        .json({ message: 'Ordem de produto atualizada com sucesso.' });
    } else {
      return res
        .status(400)
        .json({ message: 'Erro ao atualizar a ordem de produto.' });
    }
  }

  async delete(req, res) {
    const { id } = req.params;
    const db = await sqliteConnection();
    try {
      await db.run('DELETE FROM order_products WHERE id = ?', [id]);
      return res
        .status(200)
        .json({ message: 'Ordem de produto deletada com sucesso.' });
    } catch (error) {
      if (error.code === 'SQLITE_CONSTRAINT') {
        return res
          .status(400)
          .json({ message: 'Erro ao deletar a ordem de produto.' });
      }
    }
  }
}

module.exports = OrderProductsController;

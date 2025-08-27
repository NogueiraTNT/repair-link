import sqliteConnection from '../database/sqlite.js';

class OrderServicesController {
  async create(req, res) {
    const { order_id, service_id, quantidade, preco_unitario } = req.body;
    const db = await sqliteConnection();
    const orderService = await db.run(
      `INSERT INTO order_services (order_id, service_id, quantidade, preco_unitario) VALUES (?, ?, ?, ?)`,
      [order_id, service_id, quantidade, preco_unitario],
    );
    if (orderService) {
      return res
        .status(200)
        .json({ message: 'Ordem de serviço criada com sucesso.' });
    } else {
      return res
        .status(400)
        .json({ message: 'Erro ao criar a ordem de serviço.' });
    }
  }

  async index(req, res) {
    // Listar todos
    const db = await sqlconnection();
    const orderServices = await db.all('SELECT * FROM order_services');
    return res.status(200).json(orderServices);
  }

  async show(req, res) {
    const { id } = req.params;
    const db = await sqlconnection();
    const orderService = await db.get(
      'SELECT * FROM order_services WHERE id = ?',
      [id],
    );
    return res.status(200).json(orderService);
  }

  async update(req, res) {
    const { id } = req.params;
    const { order_id, service_id, quantidade, preco_unitario } = req.body;
    const db = await sqlconnection();
    const orderService = await db.run(
      `UPDATE order_services SET order_id = ?, service_id = ?, quantidade = ?, preco_unitario = ? WHERE id = ?`,
      [order_id, service_id, quantidade, preco_unitario, id],
    );
    if (orderService) {
      return res
        .status(200)
        .json({ message: 'Ordem de serviço atualizada com sucesso.' });
    } else {
      return res
        .status(400)
        .json({ message: 'Erro ao atualizar a ordem de serviço.' });
    }
  }

  async delete(req, res) {
    const { id } = req.params;
    const db = await sqlconnection();
    try {
      await db.run('DELETE FROM order_services WHERE id = ?', [id]);
      return res
        .status(200)
        .json({ message: 'Ordem de serviço deletada com sucesso.' });
    } catch (error) {
      if (error.code === 'SQLITE_CONSTRAINT') {
        return res
          .status(400)
          .json({ message: 'Erro ao deletar a ordem de serviço.' });
      }
    }
  }
}

export default OrderServicesController;

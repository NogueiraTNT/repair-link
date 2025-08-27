const sqliteConnection = require('../database/sqlite');

class ProductsController {
  async create(req, res) {
    const {
      code,
      nome,
      descricao,
      preco_compra,
      preco_venda,
      estoque,
      min_estoque,
      status,
      user_id,
    } = req.body;
    const db = await sqliteConnection();

    const product = await db.run(
      `INSERT INTO products (code, nome, descricao, preco_compra, preco_venda, estoque, min_estoque, status, user_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        code,
        nome,
        descricao,
        preco_compra,
        preco_venda,
        estoque,
        min_estoque,
        status,
        user_id,
      ],
    );

    return res.status(201).json({
      message: 'Produto criado com sucesso!',
      productId: product.lastID,
    });
  }

  async index(req, res) {
    // Listar todos
    const db = await sqliteConnection();
    const products = await db.all('SELECT * FROM products');
    return res.status(200).json(products);
  }

  async show(req, res) {
    const { id } = req.params;
    const db = await sqliteConnection();
    const product = await db.get('SELECT * FROM products WHERE id = ?', [id]);

    if (!product) {
      return res.status(404).json({ message: 'Produto não encontrado.' });
    }

    return res.status(200).json(product);
  }

  async update(req, res) {
    const { id } = req.params;
    const { nome, descricao, preco_venda, estoque } = req.body; // Apenas campos atualizáveis
    const db = await sqliteConnection();

    await db.run(
      `UPDATE products SET nome = ?, descricao = ?, preco_venda = ?, estoque = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
      [nome, descricao, preco_venda, estoque, id],
    );

    return res.status(200).json({ message: 'Produto atualizado com sucesso.' });
  }

  async delete(req, res) {
    const { id } = req.params;
    const db = await sqliteConnection();

    try {
      await db.run('DELETE FROM products WHERE id = ?', [id]);
      return res.status(200).json({ message: 'Produto deletado com sucesso.' });
    } catch (error) {
      if (error.code === 'SQLITE_CONSTRAINT') {
        return res.status(400).json({
          message:
            'Não é possível deletar o produto, pois ele está associado a uma ou mais ordens de serviço.',
        });
      }
      return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
  }
}

module.exports = ProductsController;

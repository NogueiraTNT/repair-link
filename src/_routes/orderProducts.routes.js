const { Router } = require('express');
const OrderProductsController = require('../_controllers/OrderProductsController');

const orderProductsRoutes = Router();
const orderProductsController = new OrderProductsController();

orderProductsRoutes.post('/', orderProductsController.create);
orderProductsRoutes.get('/', orderProductsController.index);
orderProductsRoutes.get('/:id', orderProductsController.show);
orderProductsRoutes.put('/:id', orderProductsController.update);
orderProductsRoutes.delete('/:id', orderProductsController.delete);

module.exports = orderProductsRoutes;

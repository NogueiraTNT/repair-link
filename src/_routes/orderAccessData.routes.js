const { Router } = require('express');
const OrderAccessDataController = require('../_controllers/OrderAccessDataController');

const orderAccessDataRoutes = Router();
const orderAccessDataController = new OrderAccessDataController();

orderAccessDataRoutes.post('/', orderAccessDataController.create);
orderAccessDataRoutes.get('/', orderAccessDataController.index);
orderAccessDataRoutes.get('/:id', orderAccessDataController.show);
orderAccessDataRoutes.put('/:id', orderAccessDataController.update);
orderAccessDataRoutes.delete('/:id', orderAccessDataController.delete);

module.exports = orderAccessDataRoutes;

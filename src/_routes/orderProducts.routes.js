import { Router } from 'express';
import OrderProductsController from '../_controllers/OrderProductsController.js';

const orderProductsRoutes = Router();
const orderProductsController = new OrderProductsController();

orderProductsRoutes.post('/', orderProductsController.create);
orderProductsRoutes.get('/', orderProductsController.index);
orderProductsRoutes.get('/:id', orderProductsController.show);
orderProductsRoutes.put('/:id', orderProductsController.update);
orderProductsRoutes.delete('/:id', orderProductsController.delete);

export default orderProductsRoutes;

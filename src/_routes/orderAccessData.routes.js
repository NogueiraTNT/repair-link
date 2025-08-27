import { Router } from 'express';
import OrderAccessDataController from '../_controllers/OrderAccessDataController.js';

const orderAccessDataRoutes = Router();
const orderAccessDataController = new OrderAccessDataController();

orderAccessDataRoutes.post('/', orderAccessDataController.create);
orderAccessDataRoutes.get('/', orderAccessDataController.index);
orderAccessDataRoutes.get('/:id', orderAccessDataController.show);
orderAccessDataRoutes.put('/:id', orderAccessDataController.update);
orderAccessDataRoutes.delete('/:id', orderAccessDataController.delete);

export default orderAccessDataRoutes;

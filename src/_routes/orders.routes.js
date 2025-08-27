import { Router } from 'express';
import OrdersController from '../_controllers/OrdersController.js';

const ordersRoutes = Router();
const ordersController = new OrdersController();

ordersRoutes.post('/', ordersController.create);
ordersRoutes.get('/', ordersController.index);
ordersRoutes.get('/:id', ordersController.show);
ordersRoutes.put('/:id', ordersController.update);
ordersRoutes.delete('/:id', ordersController.delete);

export default ordersRoutes;

import { Router } from 'express';
import OrdersController from '../_controllers/OrdersController.js';
import ensureAuthenticated from '../middlewares/ensureAuthenticated.js';

const ordersRoutes = Router();
const ordersController = new OrdersController();

ordersRoutes.use(ensureAuthenticated);

ordersRoutes.post('/', ordersController.create);
ordersRoutes.get('/', ordersController.index);
ordersRoutes.get('/:id', ordersController.show);
ordersRoutes.put('/:id', ordersController.update);
ordersRoutes.delete('/:id', ordersController.delete);

export default ordersRoutes;

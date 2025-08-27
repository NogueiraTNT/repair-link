import { Router } from 'express';
import OrderServicesController from '../_controllers/OrderServicesController.js';
import ensureAuthenticated from '../middlewares/ensureAuthenticated.js';

const usersRoutes = Router();
const orderServicesController = new OrderServicesController();

usersRoutes.use(ensureAuthenticated);

usersRoutes.post('/', orderServicesController.create);
usersRoutes.get('/', orderServicesController.index);
usersRoutes.get('/:id', orderServicesController.show);
usersRoutes.put('/:id', orderServicesController.update);
usersRoutes.delete('/:id', orderServicesController.delete);

export default usersRoutes;

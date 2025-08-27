import { Router } from 'express';
import OrderServicesController from '../_controllers/OrderServicesController.js';

const usersRoutes = Router();
const orderServicesController = new OrderServicesController();

usersRoutes.post('/', orderServicesController.create);
usersRoutes.get('/', orderServicesController.index);
usersRoutes.get('/:id', orderServicesController.show);
usersRoutes.put('/:id', orderServicesController.update);
usersRoutes.delete('/:id', orderServicesController.delete);

export default usersRoutes;

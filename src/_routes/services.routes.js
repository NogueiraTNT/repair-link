import { Router } from 'express';
import ServicesController from '../_controllers/ServicesController.js';
import ensureAuthenticated from '../middlewares/ensureAuthenticated.js';

const usersRoutes = Router();
const servicesController = new ServicesController();

usersRoutes.use(ensureAuthenticated);

usersRoutes.post('/', servicesController.create);
usersRoutes.get('/', servicesController.index);
usersRoutes.get('/:id', servicesController.show);
usersRoutes.put('/:id', servicesController.update);
usersRoutes.delete('/:id', servicesController.delete);

export default usersRoutes;

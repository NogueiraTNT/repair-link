import { Router } from 'express';
import ClientsController from '../_controllers/ClientsController.js';
import ensureAuthenticated from '../middlewares/ensureAuthenticated.js';

const usersRoutes = Router();
const clientsController = new ClientsController();

usersRoutes.use(ensureAuthenticated);

usersRoutes.post('/', clientsController.create);
usersRoutes.get('/', clientsController.index);
usersRoutes.get('/:id', clientsController.show);
usersRoutes.put('/:id', clientsController.update);
usersRoutes.delete('/:id', clientsController.delete);

export default usersRoutes;

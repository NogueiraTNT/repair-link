import { Router } from 'express';
import ClientsController from '../_controllers/ClientsController.js';

const usersRoutes = Router();
const clientsController = new ClientsController();

usersRoutes.post('/', clientsController.create);
usersRoutes.get('/', clientsController.index);
usersRoutes.get('/:id', clientsController.show);
usersRoutes.put('/:id', clientsController.update);
usersRoutes.delete('/:id', clientsController.delete);

export default usersRoutes;

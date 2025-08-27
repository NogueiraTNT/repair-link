import { Router } from 'express';
import UsersController from '../_controllers/UsersController.js';

const usersRoutes = Router();
const usersController = new UsersController();

usersRoutes.post('/', usersController.create);
usersRoutes.get('/', usersController.index);
usersRoutes.get('/:id', usersController.show);
usersRoutes.put('/:id', usersController.update);
usersRoutes.delete('/:id', usersController.delete);

export default usersRoutes;

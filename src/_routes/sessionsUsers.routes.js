import { Router } from 'express';
import SessionsUsersController from '../_controllers/SessionsUsersController.js';

const sessionsUsersRoutes = Router();
const sessionsUsersController = new SessionsUsersController();

sessionsUsersRoutes.post('/', sessionsUsersController.create);

export default sessionsUsersRoutes;

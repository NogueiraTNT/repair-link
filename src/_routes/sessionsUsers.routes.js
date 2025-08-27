import { Router } from 'express';
import SessionsUsersController from '../_controllers/SessionsUsersController.js';
import ensureAuthenticated from '../middlewares/ensureAuthenticated.js';

const sessionsUsersRoutes = Router();
const sessionsUsersController = new SessionsUsersController();

sessionsUsersRoutes.use(ensureAuthenticated);

sessionsUsersRoutes.post('/', sessionsUsersController.create);

export default sessionsUsersRoutes;

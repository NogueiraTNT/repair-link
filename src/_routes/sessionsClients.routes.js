import { Router } from 'express';
import SessionsClientsController from '../_controllers/SessionsClientsController.js';
import ensureAuthenticated from '../middlewares/ensureAuthenticated.js';

const sessionsClientsRoutes = Router();
const sessionsClientsController = new SessionsClientsController();

sessionsClientsRoutes.use(ensureAuthenticated);

sessionsClientsRoutes.post('/', sessionsClientsController.create);

export default sessionsClientsRoutes;

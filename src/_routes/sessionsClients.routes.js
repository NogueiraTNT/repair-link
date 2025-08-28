import { Router } from 'express';
import SessionsClientsController from '../_controllers/SessionsClientsController.js';

const sessionsClientsRoutes = Router();
const sessionsClientsController = new SessionsClientsController();

sessionsClientsRoutes.post('/', sessionsClientsController.create);

export default sessionsClientsRoutes;

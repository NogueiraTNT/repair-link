const { Router } = require('express');
const ClientsController = require('../_controllers/ClientsController');

const usersRoutes = Router();
const clientsController = new ClientsController();

usersRoutes.post('/', clientsController.create);
usersRoutes.get('/', clientsController.index);
usersRoutes.get('/:id', clientsController.show);
usersRoutes.put('/:id', clientsController.update);
usersRoutes.delete('/:id', clientsController.delete);

module.exports = usersRoutes;

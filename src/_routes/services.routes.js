const { Router } = require('express');
const ServicesController = require('../_controllers/ServicesController');

const usersRoutes = Router();
const servicesController = new ServicesController();

usersRoutes.post('/', servicesController.create);
usersRoutes.get('/', servicesController.index);
usersRoutes.get('/:id', servicesController.show);
usersRoutes.put('/:id', servicesController.update);
usersRoutes.delete('/:id', servicesController.delete);

module.exports = usersRoutes;

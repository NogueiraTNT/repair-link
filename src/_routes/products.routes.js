import { Router } from 'express';
import ProductsController from '../_controllers/ProductsController.js';
import ensureAuthenticated from '../middlewares/ensureAuthenticated.js';

const productsRoutes = Router();
const productsController = new ProductsController();

productsRoutes.use(ensureAuthenticated);

productsRoutes.post('/', productsController.create);
productsRoutes.get('/', productsController.index);
productsRoutes.get('/:id', productsController.show);
productsRoutes.put('/:id', productsController.update);
productsRoutes.delete('/:id', productsController.delete);

export default productsRoutes;

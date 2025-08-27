import usersRoutes from './_routes/users.routes.js';
import productsRoutes from './_routes/products.routes.js';
import clientsRoutes from './_routes/clients.routes.js';
import ordersRoutes from './_routes/orders.routes.js';
import servicesRoutes from './_routes/services.routes.js';
import orderServicesRoutes from './_routes/orderServices.routes.js';
import orderProductsRoutes from './_routes/orderProducts.routes.js';
import orderAccessDataRoutes from './_routes/orderAccessData.routes.js';
import sessionsUsersRoutes from './_routes/sessionsUsers.routes.js';
import sessionsClientsRoutes from './_routes/sessionsClients.routes.js';

export default [
  { path: '/users', router: usersRoutes },
  { path: '/products', router: productsRoutes },
  { path: '/clients', router: clientsRoutes },
  { path: '/orders', router: ordersRoutes },
  { path: '/services', router: servicesRoutes },
  { path: '/orderServices', router: orderServicesRoutes },
  { path: '/orderProducts', router: orderProductsRoutes },
  { path: '/orderAccessData', router: orderAccessDataRoutes },
  { path: '/sessionsUsers', router: sessionsUsersRoutes },
  { path: '/sessionsClients', router: sessionsClientsRoutes },
];

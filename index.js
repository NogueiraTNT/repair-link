const { configDotenv } = require('dotenv');
const express = require('express');
const productsRoutes = require('./src/_routes/products.routes');
const usersRoutes = require('./src/_routes/users.routes');
const clientsRoutes = require('./src/_routes/clients.routes');
const ordersRoutes = require('./src/_routes/orders.routes');
const servicesRoutes = require('./src/_routes/services.routes');
const orderServicesRoutes = require('./src/_routes/orderServices.routes');
const orderProductsRoutes = require('./src/_routes/orderProducts.routes');
const orderAccessDataRoutes = require('./src/_routes/orderAccessData.routes');

const app = express();

configDotenv();

app.get('/', (req, res) => res.json({ message: 'API rodando!' }));
app.use('/users', usersRoutes);
app.use('/products', productsRoutes);
app.use('/clients', clientsRoutes);
app.use('/orders', ordersRoutes);
app.use('/services', servicesRoutes);
app.use('/orderServices', orderServicesRoutes);
app.use('/orderProducts', orderProductsRoutes);
app.use('/orderAccessData', orderAccessDataRoutes);

app.listen(process.env.PORT, () => {
  console.log('Server running on port: ' + process.env.PORT);
});

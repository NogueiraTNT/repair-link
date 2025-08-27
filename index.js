import { configDotenv } from 'dotenv';
import express from 'express';
// import jwt from 'jsonwebtoken';
import routes from './src/index.js';

const app = express();

configDotenv();

app.get('/', (req, res) => res.json({ message: 'API rodando!' }));
routes.forEach((route) => {
  app.use(route.path, route.router);
});

app.listen(process.env.PORT, () => {
  console.log('Server running!');
});

const { configDotenv } = require('dotenv');
const express = require('express');

const app = express();

configDotenv();

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(process.env.PORT, () => {
  console.log('Server running on port: ' + process.env.PORT);
});

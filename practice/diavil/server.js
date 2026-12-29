const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/about', (req, res) => {
  res.send('This is about page');
});

app.get('/product', (req, res) => {
  res.send('This is product page of india');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/users', (req, res) => {
  res.json([
    { name: 'John', id: 1 },
    { name: 'Ritik', id: 2 },
    { name: 'Rashee', id: 3 },
    { name: 'Aman', id: 4 },
  ]);
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

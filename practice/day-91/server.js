const app = require('./src/app');
const connectDatabase = require('./src/config/database');
require('dotenv').config();

connectDatabase();

app.listen(3000, () => {
  console.log(`Server is running on port 3000`);
});
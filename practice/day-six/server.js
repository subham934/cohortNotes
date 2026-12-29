// server start karna
// database connection karna

const app = require('./src/app');
const mongoose = require('mongoose');

async function connectDatabase() {
  await mongoose
    .connect(
      'mongodb+srv://subham:tpXCc44XGqOtQVVp@cluster0.ftyj8ic.mongodb.net/day-6'
    )
    .then(() => {
      console.log('Database connected successfully');
    })
    .catch((err) => {
      console.error('Database connection error:', err);
    });
}

connectDatabase();

app.listen(3000, () => {
  console.log(`Server is running on port 3000`);
});

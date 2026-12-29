const mongoose = require('mongoose');

async function connectDatabase() {
  await mongoose
    .connect(
      process.env.MONGO_URI
    )
    .then(() => {
      console.log('Database connected successfully');
    })
    .catch((err) => {
      console.error('Database connection error:', err);
    });
}

module.exports = connectDatabase;
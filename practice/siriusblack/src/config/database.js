const mongoose = require('mongoose');

function connectDB() {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log('Connected to MongoDB Database!!!');
    })
    .catch((err) => {
      console.log('Error connecting to MongoDB', err);
    });
}

module.exports = connectDB;

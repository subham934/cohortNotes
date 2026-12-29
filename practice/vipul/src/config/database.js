const mongoose = require('mongoose');

const connectDatabase = () => {
  mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB Successfully');
  }).catch((error) => {
    console.error('Database connection error:', error);
  });
};

module.exports = connectDatabase;
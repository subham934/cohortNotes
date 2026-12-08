import mongoose from 'mongoose';

export let connectDB = async () => {
  try {
    let URI = process.env.MONGO_URI;
    if (!URI) return;
    await mongoose.connect(URI);
    console.log("Connected to MongoDB")
  } catch (error) {
    console.log('Error in connecting DB: ', error);
  }
};


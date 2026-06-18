const mongoose = require('mongoose');

let mongodInstance = null;

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecommerce';
  try {
    console.log('Using Mongo URI:', uri);
    const conn = await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
    return;
  } catch (err) {
    console.warn('Primary MongoDB connection failed, falling back to in-memory MongoDB. Error:', err.message);
  }

  // Fallback to in-memory MongoDB for development when no external MongoDB is available
  try {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    console.log('Starting in-memory MongoDB...');
    mongodInstance = await MongoMemoryServer.create();
    const memUri = mongodInstance.getUri();
    const conn = await mongoose.connect(memUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to in-memory MongoDB');
  } catch (memErr) {
    console.error('Failed to start in-memory MongoDB:', memErr);
    process.exit(1);
  }
};

module.exports = connectDB;

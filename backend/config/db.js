// Handles connection to MongoDB using Mongoose
const mongoose = require('mongoose');


/**
 * Connects to MongoDB using the connection string from environment variables.
 * Exits the process if the connection fails.
 */
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected Successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
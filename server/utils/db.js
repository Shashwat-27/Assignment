const mongoose = require('mongoose');

// const URI ="mongodb://127.0.0.1:27017/mern_admin";

// Use the URI from environment variables
// This allows you to keep sensitive information like database connection strings out of your codebase
// Make sure to set the MONGODB_URI environment variable in your .env file
// Example: MONGODB_URI=mongodb://
const URI= process.env.MONGODB_URI; 




// connectDB function to connect to MongoDB
// This function uses mongoose to connect to the MongoDB database
// It logs a success message if the connection is successful, or an error message if it fails
// If the connection fails, it exits the process with a failure code

const connectDB = async () => {
  try {
    await mongoose.connect(URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:" );
    process.exit(0); // Exit the process with failure
  }
};



module.exports = connectDB;
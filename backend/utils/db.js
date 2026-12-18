const mongoose = require("mongoose");


const connectDB = async () => {
    try {
      await mongoose.connect(process.env.DB_URL); // use DB_URL directly
      console.log("MongoDB Connected Successfully!");
    } catch (error) {
      console.error(error);
      console.error("MongoDB Connection Failed:", error.message);
    }
  };
  
  module.exports = connectDB;
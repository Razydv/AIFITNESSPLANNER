// config/db.js

import mongoose from "mongoose";

const connectDB = async () => {
  try {

    const connection = await mongoose.connect(process.env.MONGO_URI, {
      tls: true,
      tlsAllowInvalidCertificates: false,
    });

    console.log(`MongoDB Connected: ${connection.connection.host}`);

  } catch (error) {

    console.log("MongoDB Connection Error:", error.message);

    process.exit(1);
  }
};

export default connectDB;
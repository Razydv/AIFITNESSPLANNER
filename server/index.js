import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

import { generateResponse } from "./gemini.js";

// IMPORT USER SCHEMA
import User from "./schema/User.js";

// IMPORT FITNESS CHAT SCHEMA
import FitnessChat from "./schema/FitnessChat.js";

// IMPORT DB CONNECTION
import connectDB from "./config/db.js";

dotenv.config();

const app = express();

// CONNECT DATABASE
connectDB();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

/* =========================================
   REGISTER ROUTE
========================================= */
app.post("/register", async (req, res) => {
  try {
    const { name, username, email, password } = req.body;

    if (!name || !username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // CHECK EXISTING USER
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // CREATE USER
    const newUser = await User.create({
      name,
      username,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      success: true,

      message: "User registered successfully",

      user: {
        id: newUser._id,
        name: newUser.name,
        username: newUser.username,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});
/* =========================================
   CHAT ROUTE
========================================= */
app.post("/chat", async (req, res) => {
  try {

    // GET MESSAGE
    const { message } = req.body;

    // // GET USER ID FROM AUTH MIDDLEWARE
    // const userId = req.user._id;

    // VALIDATION
    if (!message || message.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    // GENERATE AI RESPONSE
    const reply = await generateResponse(message);

    // CREATE FITNESS CHAT OBJECT
    const newChat = await FitnessChat.create({
      userMessage: message,
      aiResponse: reply,
    });
    console.log(newChat);

    // SEND RESPONSE
    res.status(201).json({
      success: true,
      message: "Chat saved successfully", 
      chat: newChat,
    });

  } catch (error) {

    console.log("Chat Route Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});
/* =========================================
   GET USER CHAT HISTORY
========================================= */
app.get("/chat-history", async (req, res) => {
  try {
    const { email } = req.body;

    // CHECK EMAIL
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    // FIND USER USING EMAIL
    const user = await User.findOne({ email }).populate("userFitnessChats");

    // USER NOT FOUND
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    console.log(user.userFitnessChats);
    // SEND CHAT HISTORY
    res.json({
      success: true,

      chats: user.userFitnessChats,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});
/* =========================================
   SERVER
========================================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});

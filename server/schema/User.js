// schema/User.js

import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // USER NAME
    name: {
      type: String,
      required: true,
    },

    // USERNAME
    username: {
      type: String,
      required: true,
      unique: true,
    },

    // EMAIL
    email: {
      type: String,
      required: true,
      unique: true,
    },

    // PASSWORD
    password: {
      type: String,
      required: true,
    },

    // FITNESS CHAT HISTORY
    userFitnessChats: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FitnessChat",
    },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

export default User;

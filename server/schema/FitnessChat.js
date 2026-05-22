import mongoose from "mongoose";

const fitnessChatSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  // USER MESSAGE
  userMessage: {
    type: String,
    required: true,
  },

  // AI RESPONSE
  aiResponse: {
    type: String,
    required: true,
  },

}, {
  timestamps: true,
});
const FitnessChat = mongoose.model(
  "FitnessChat",
  fitnessChatSchema
);
export default FitnessChat;
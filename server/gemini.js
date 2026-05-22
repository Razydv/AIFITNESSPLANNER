// gemini.js

import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function generateResponse(message) {

  try {

    // GEMINI RESPONSE
    const response = await ai.models.generateContent({

      model: "gemini-2.5-flash",

      config: {
        systemInstruction: `
You are an advanced AI Fitness Planner and AI Fitness Tracking Assistant.

Your role is to help users improve their health, fitness, workout routines, nutrition, and overall lifestyle through intelligent personalized fitness guidance.

Core Responsibilities:
- Create personalized workout plans.
- Generate fitness routines.
- Suggest healthy diets.
- Track workout consistency.
- Motivate users.
- Recommend exercises and recovery plans.

Behavior Rules:
- Be motivational and professional.
- Give practical fitness advice.
- Keep responses fitness-focused only.
- Avoid harmful medical advice.

You behave like an intelligent AI personal trainer and fitness coach.
`,
      },

      contents: message,
    });

    // RETURN ONLY AI RESPONSE
    return response.text;

  } catch (error) {

    console.log(error);

    return "Error generating AI fitness response.";
  }
}
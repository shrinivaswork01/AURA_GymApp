
import { GoogleGenAI, Type } from "@google/genai";

// Fix: Strictly follow official initialization guidelines with process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateWorkoutPlan = async (goal: string, fitnessLevel: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a detailed weekly workout plan for a user with the goal: "${goal}" and fitness level: "${fitnessLevel}". Focus on volume, progression, and specific exercises. Format as markdown.`,
    config: {
      temperature: 0.7,
      topP: 0.9,
    },
  });
  return response.text;
};

export const generateDietPlan = async (preferences: string, calories: number) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a daily diet plan with approximately ${calories} calories. User preferences: "${preferences}". Include macronutrient breakdowns (Protein, Carbs, Fat) for each meal. Format as markdown.`,
    config: {
      temperature: 0.7,
    },
  });
  return response.text;
};

export const getProgressFeedback = async (stats: any) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze this user's recent progress: ${JSON.stringify(stats)}. Provide encouraging and scientifically-backed feedback in a few concise bullet points.`,
  });
  return response.text;
};

import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const enhanceUserBio = async (currentBio: string, interests: string[]): Promise<string> => {
  if (!apiKey) {
    console.warn("API Key is missing for Gemini");
    return currentBio;
  }

  try {
    const prompt = `
      You are a curator for an exclusive, bohemian luxury community called 'ELYSIAN'. 
      The brand represents sophistication, depth, travel, and authentic brotherhood.
      
      Rewrite the following user bio to be elegant, intriguing, and culturally rich. 
      Avoid corporate jargon. Use words that evoke soul, journey, and craft.
      Keep it under 60 words.
      
      User's current bio: "${currentBio}"
      User's interests: ${interests.join(', ')}
      
      Return ONLY the rewritten bio text.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text?.trim() || currentBio;
  } catch (error) {
    console.error("Error enhancing bio:", error);
    return currentBio; // Fallback to original
  }
};
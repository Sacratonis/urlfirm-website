import { GoogleGenAI, Type } from "@google/genai";
import { AiAnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeUrlWithGemini = async (url: string): Promise<AiAnalysisResult> => {
  try {
    const modelId = "gemini-2.5-flash";
    
    const response = await ai.models.generateContent({
      model: modelId,
      contents: `Analyze this URL string: "${url}". 
      1. Create a very short, memorable, and relevant "slug" (alias) for a URL shortener (max 12 chars, alphanumeric only, no spaces).
      2. Generate 2-3 short categorization tags.
      3. Generate a short, clean title for this link based on the words in the URL.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestedAlias: { type: Type.STRING, description: "A short, catchy alias for the URL" },
            tags: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "2-3 tags describing the URL content"
            },
            title: { type: Type.STRING, description: "A readable title for the link" }
          },
          required: ["suggestedAlias", "tags", "title"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AiAnalysisResult;
    }
    
    throw new Error("Empty response from AI");
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback if AI fails
    return {
      suggestedAlias: Math.random().toString(36).substring(2, 8),
      tags: ["uncategorized"],
      title: "Link"
    };
  }
};
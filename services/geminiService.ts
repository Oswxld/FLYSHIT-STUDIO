import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateCampaignImage = async (prompt: string): Promise<string | null> => {
  try {
    const ai = getClient();
    // Using gemini-2.5-flash-image for speed and general availability, 
    // though gemini-3-pro-image-preview would be better for high-res if available to user.
    const model = 'gemini-2.5-flash-image'; 
    
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
            aspectRatio: "1:1", 
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image Generation Error:", error);
    throw error;
  }
};

export const generateProductDescription = async (productName: string): Promise<string> => {
  try {
    const ai = getClient();
    const model = 'gemini-2.5-flash';
    
    const prompt = `Write a gritty, avant-garde, short product description (max 30 words) for a streetwear item called "${productName}". 
    Focus on material, silence, rebellion, and darkness. No emojis.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Description unavailable due to network interference.";
  } catch (error) {
    console.error("Gemini Text Generation Error:", error);
    return "Data corrupted. Description unavailable.";
  }
};

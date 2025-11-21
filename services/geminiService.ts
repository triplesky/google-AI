import { GoogleGenAI, Type } from "@google/genai";
import { LocationData } from '../types';

// Initialize Gemini API
// Note: process.env.API_KEY is injected by the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeLocation = async (lat: number, lng: number): Promise<LocationData> => {
  const modelId = 'gemini-2.5-flash';
  
  const prompt = `
    I am looking at a 3D globe. I have clicked on the coordinates: Latitude ${lat}, Longitude ${lng}.
    
    Please analyze this location. 
    1. Identify if it is on land or water.
    2. If land, identify the nearest city, country, or major landmark.
    3. If water, identify the ocean or sea.
    4. Provide a brief, engaging description of this specific area.
    5. List 3 interesting short facts about this region (historical, geographical, or cultural).
    
    Return the data in strict JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "Name of the location (City, Landmark, or Ocean Name)" },
            description: { type: Type.STRING, description: "A paragraph describing the location." },
            facts: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Three interesting facts about the location." 
            },
            type: { type: Type.STRING, enum: ['city', 'landmark', 'water', 'terrain', 'unknown'] },
            coordinates: {
              type: Type.OBJECT,
              properties: {
                lat: { type: Type.NUMBER },
                lng: { type: Type.NUMBER }
              }
            }
          },
          required: ["name", "description", "facts", "type"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    
    const data = JSON.parse(text);
    // Ensure coordinates are passed back or defaulted if model missed them (though we passed them in)
    return {
      ...data,
      coordinates: { lat, lng }
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      name: "Unknown Location",
      description: "We couldn't retrieve specific details for this location at the moment. Please check your connection or try a nearby spot.",
      facts: ["Coordinates: " + lat.toFixed(2) + ", " + lng.toFixed(2)],
      type: 'unknown',
      coordinates: { lat, lng }
    };
  }
};

export const askGeminiAboutLocation = async (locationContext: string, userQuestion: string): Promise<string> => {
  const modelId = 'gemini-2.5-flash';
  
  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: `Context: User is exploring ${locationContext} on a 3D globe.
User Question: ${userQuestion}
Answer the question concisely and helpfully.`,
    });

    return response.text || "I couldn't process that question.";
  } catch (error) {
    console.error("Chat Error:", error);
    return "Sorry, I encountered an error while thinking about that.";
  }
};

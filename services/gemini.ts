
import { GoogleGenAI, Type } from "@google/genai";
import { DetectionResult } from "../types";

export const detectClothingFromImage = async (base64Image: string): Promise<DetectionResult[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  const prompt = `Analyze this image frame from a video. Identify any items from the following categories:
  
  1. Fashion & Clothing: Shirts, pants, shoes, jackets, etc.
  2. Kitchen Essentials: Appliances (fridge, microwave, kettle, coffee maker), Cookware (pots, pans), Utensils, Dishes/Cutlery, and Storage.
  3. Living Room: Sofa, coffee tables, TV/stands, curtains, lighting/lamps, rugs, and decorative items.
  4. Bedroom: Bed frames, bedding (pillows, sheets), wardrobes, and nightstands.
  5. Bathroom: Towels, mats, shower curtains, toiletries, and mirrors.
  6. Utility & Cleaning: Washing machines, irons, brooms, mops, and cleaning supplies.
  7. Safety & Tools: First-aid kits, fire extinguishers, tool kits, and flashlights.
  8. Comfort: AC/fans, heaters, plants, and bookshelves.

  For each item found:
  - Identify the Category (e.g., "Kitchen", "Living Room", "Fashion").
  - Identify the specific Item Name (e.g., "Stainless Steel Kettle", "Denim Jacket").
  - Suggest a style or brand.
  - Provide a short description.
  - Generate generic shopping search links for major platforms.
  
  Return results in structured JSON format.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: base64Image.split(",")[1] || base64Image
              }
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING },
              clothingType: { type: Type.STRING, description: "The name of the detected item" },
              brandSuggestion: { type: Type.STRING },
              description: { type: Type.STRING },
              shoppingLinks: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    platform: { type: Type.STRING },
                    url: { type: Type.STRING }
                  },
                  required: ["platform", "url"]
                }
              },
              confidence: { type: Type.NUMBER }
            },
            required: ["category", "clothingType", "brandSuggestion", "description", "shoppingLinks", "confidence"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Detection Error:", error);
    throw new Error("Failed to analyze image. Please try again.");
  }
};

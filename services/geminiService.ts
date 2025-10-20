
import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";

if (!process.env.API_KEY) {
  // In a real app, you would want to handle this more gracefully.
  // Perhaps showing a message to the user that the API key is missing.
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = (error) => reject(error);
  });
};

export const analyzeImage = async (image: File): Promise<string> => {
    const base64Image = await fileToBase64(image);
    const imagePart = {
        inlineData: {
            mimeType: image.type,
            data: base64Image,
        },
    };
    const textPart = {
        text: "Provide a detailed description of this image in English. Then, under a clear heading, provide the same detailed description in Arabic."
    };

    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [imagePart, textPart] },
    });

    return response.text;
};


export const generateOrEditImage = async (prompt: string, images: { file: File }[]): Promise<string> => {
    const imageParts = await Promise.all(
        images.map(async (img) => {
            const base64Image = await fileToBase64(img.file);
            return {
                inlineData: {
                    data: base64Image,
                    mimeType: img.file.type,
                },
            };
        })
    );

    const textPart = { text: prompt };

    const parts = [...imageParts, textPart];

    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });
    
    // The response for image generation/editing is in the first candidate's content parts
    const firstPart = response.candidates?.[0]?.content?.parts[0];
    if (firstPart && 'inlineData' in firstPart && firstPart.inlineData) {
        return firstPart.inlineData.data;
    }
    
    throw new Error("No image data found in API response.");
};

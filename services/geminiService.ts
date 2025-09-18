import { GoogleGenAI, Modality } from "@google/genai";
import { ImageState, Quality } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}
  
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToGenerativePart = (base64Data: string) => {
    const match = base64Data.match(/^data:(.+);base64,(.+)$/);
    if (!match) throw new Error("Invalid base64 string");
    const mimeType = match[1];
    const data = match[2];
    return {
      inlineData: {
        mimeType,
        data
      },
    };
};

const getQualityPrompt = (quality: Quality): string => {
    switch (quality) {
        case Quality.FourK:
            return 'The final image must be 4K resolution, with ultra-high detail and photorealistic quality.';
        case Quality.EightK:
            return 'The final image must be 8K resolution, with professional-grade, photorealistic detail suitable for high-end advertising.';
        case Quality.HD:
        default:
            return 'The final image should be HD (High Definition) quality.';
    }
};

export const generateFashionImage = async (
    userPrompt: string,
    bgPrompt: string,
    quality: Quality
): Promise<string | null> => {
    const qualityInstruction = getQualityPrompt(quality);
    const fullPrompt = `Generate a high-quality fashion photograph. 
    Scene description: "${bgPrompt}". 
    Model and clothing details: "${userPrompt}". 
    ${qualityInstruction}
    The style should be professional and suitable for e-commerce.`;

    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: fullPrompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/png',
          aspectRatio: '3:4',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes = response.generatedImages[0].image.imageBytes;
        return `data:image/png;base64,${base64ImageBytes}`;
    }
    
    return null;
};

export const editFashionImage = async (
    images: ImageState,
    userPrompt: string,
    bgPrompt: string,
    quality: Quality
): Promise<string | null> => {

    const parts: any[] = [];
    let instruction = `You are a professional fashion photoshoot editor. `;

    if (images.model) {
        parts.push(fileToGenerativePart(images.model.base64));
        instruction += `Take the primary image of the model. `;
    }

    if (images.products.length > 0) {
        images.products.forEach(product => {
            parts.push(fileToGenerativePart(product.base64));
        });
        instruction += `Realistically place the provided product image(s) onto the model, paying close attention to fabric drape, shadows, and fit. `;
    }
    
    if (images.background) {
        parts.push(fileToGenerativePart(images.background.base64));
        instruction += `Seamlessly composite the model (with the product, if provided) into the background image. `;
    } else {
        instruction += `Generate a background based on this description: "${bgPrompt}". `;
    }

    const qualityInstruction = getQualityPrompt(quality);
    instruction += `The final image should have this overall style and lighting: "${userPrompt}". ${qualityInstruction} Preserve the model's facial features.`;
    parts.push({ text: instruction });

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: { parts },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
    });

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            return `data:image/png;base64,${base64ImageBytes}`;
        }
    }
    return null;
};

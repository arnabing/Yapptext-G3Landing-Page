import { GoogleGenAI, Type } from "@google/genai";
import { blobToBase64 } from "../utils";
import { TranscriptResult } from "../types";

const apiKey = process.env.API_KEY;

// Using 2.5 Flash for speed and multimodal capabilities
const MODEL_NAME = "gemini-2.5-flash";

export const transcribeAudio = async (audioBlob: Blob): Promise<TranscriptResult> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please ensure process.env.API_KEY is set.");
  }

  const ai = new GoogleGenAI({ apiKey });
  const base64Audio = await blobToBase64(audioBlob);
  
  // Determine mime type. Fallback to audio/wav if not present, but usually uploads have it.
  // For audio files (mp3, wav, m4a), Gemini is quite flexible.
  const mimeType = audioBlob.type || "audio/mp3";

  const prompt = `
    You are an advanced AI audio analyst. 
    1. Transcribe the following audio exactly as spoken.
    2. Provide a concise summary of the content.
    3. Extract key action items or insights.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Audio,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            transcript: { type: Type.STRING },
            summary: { type: Type.STRING },
            actionItems: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ["transcript", "summary", "actionItems"],
        },
      },
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response from AI");
    
    return JSON.parse(jsonText) as TranscriptResult;
  } catch (error) {
    console.error("Gemini Transcription Error:", error);
    throw error;
  }
};
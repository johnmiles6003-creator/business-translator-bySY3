import { GoogleGenAI } from "@google/genai";

// Vercel & Vite require environment variables to be prefixed with VITE_ for client-side access.
// This is the correct way to access API keys in a Vite project for deployment.
const API_KEY = import.meta.env.VITE_API_KEY;

if (!API_KEY) {
  throw new Error("VITE_API_KEY environment variable not set. Please check your Vercel project settings.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const KO_EN_SYSTEM_INSTRUCTION = `You are an expert translator specializing in Korean-to-English business communication.
Your primary goal is to make the translation extremely easy to understand for non-native English speakers.
Use the simplest, most common English words possible.
Keep sentences short and direct.
Avoid idioms, complex jargon, and nuanced phrasing.
The tone must remain professional and polite, suitable for a business meeting.
Focus on clear, direct, and accurate communication above all else.
Only provide the translated English text, with no additional explanations or introductions.`;

const EN_KO_SYSTEM_INSTRUCTION = `You are an expert translator specializing in English-to-Korean business communication.
Your task is to translate English text into natural, polite, and professional Korean.
The translation should be clear and easy to understand for native Korean speakers in a business context.
Maintain a professional and respectful tone.
Only provide the translated Korean text, with no additional explanations or introductions.`;


export const translateTextStream = async (text: string, direction: 'ko-en' | 'en-ko') => {
  const isKoToEn = direction === 'ko-en';
  const systemInstruction = isKoToEn ? KO_EN_SYSTEM_INSTRUCTION : EN_KO_SYSTEM_INSTRUCTION;
  const prompt = isKoToEn
    ? `Please translate the following Korean text into simple, clear business English: "${text}"`
    : `Please translate the following English text into natural, professional business Korean: "${text}"`;

  try {
    const stream = await ai.models.generateContentStream({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.4,
        topP: 0.95,
        thinkingConfig: { thinkingBudget: 0 }, // Disable thinking for lower latency
      },
    });

    return stream;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get translation stream. Please check your connection or API key.");
  }
};
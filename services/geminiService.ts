import { GoogleGenAI } from "@google/genai";

export const askProductQuestion = async (question: string): Promise<string> => {
  try {
    // Ensure API key is present. In a real deployment, this comes from env vars.
    // The instructions imply process.env.API_KEY is available.
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.warn("API Key not found");
      return "عذراً، خدمة المساعد الذكي غير متوفرة حالياً.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const systemInstruction = `
      You are a helpful customer support agent for a product called "NutriMax Ashwagandha".
      Answer the user's questions about Ashwagandha supplements in Arabic.
      Keep answers short, professional, and encouraging (under 50 words).
      
      Key benefits to mention if asked:
      - Reduces stress and cortisol.
      - Improves sleep quality.
      - Boosts physical and mental energy.
      - Ayurvedic adaptogen.
      
      Disclaimer: Always imply they should consult a doctor for specific medical advice.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: question,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "لم أتمكن من الرد في الوقت الحالي.";
  } catch (error) {
    console.error("Error querying Gemini:", error);
    return "حدث خطأ أثناء محاولة الإجابة. يرجى المحاولة لاحقاً.";
  }
};
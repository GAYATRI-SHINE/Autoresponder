import { GoogleGenAI, Type, Schema } from "@google/genai";
import { EmailAnalysis, Sentiment, ResponseConfig } from "../types";

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    sentiment: {
      type: Type.STRING,
      enum: [
        Sentiment.Positive,
        Sentiment.Neutral,
        Sentiment.Negative,
        Sentiment.Angry,
        Sentiment.Urgent,
        Sentiment.Confused
      ],
      description: "The overall emotional tone of the email."
    },
    intent: {
      type: Type.STRING,
      description: "The primary purpose of the email (e.g., Complaint, Request, Appreciation, Inquiry)."
    },
    urgencyScore: {
      type: Type.INTEGER,
      description: "A score from 1 to 10 indicating how urgent the response is needed."
    },
    summary: {
      type: Type.STRING,
      description: "A very brief 1-sentence summary of the email content."
    },
    suggestedReply: {
      type: Type.STRING,
      description: "A polite, professional, and context-aware email response draft."
    },
    confidence: {
        type: Type.NUMBER,
        description: "Confidence score of the analysis between 0 and 1."
    }
  },
  required: ["sentiment", "intent", "urgencyScore", "summary", "suggestedReply", "confidence"]
};

export const analyzeEmailWithGemini = async (
  emailBody: string, 
  senderName: string,
  config?: ResponseConfig
): Promise<EmailAnalysis> => {
  try {
    // Initialize inside the function to ensure process.env.API_KEY is available
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const toneInstruction = config?.tone ? `Use a ${config.tone} tone.` : "Match the tone to the detected sentiment (e.g., empathetic if angry, professional if neutral).";
    const lengthInstruction = config?.length ? `Keep the response ${config.length}.` : "Keep the response standard length.";
    const contextInstruction = config?.context ? `IMPORTANT: Incorporate the following specific context/instructions into the reply: "${config.context}"` : "";

    const prompt = `
      You are an expert AI email assistant. 
      Analyze the following email from "${senderName}".
      
      1. Determine the sentiment, intent, and urgency.
      2. Draft a professional response adhering to these rules:
         - ${toneInstruction}
         - ${lengthInstruction}
         - ${contextInstruction}
      
      Email Body:
      """
      ${emailBody}
      """
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.4, 
      }
    });

    let jsonText = response.text;
    if (!jsonText) {
        throw new Error("No response from AI");
    }

    // Clean up markdown code blocks if present (e.g. ```json ... ```)
    jsonText = jsonText.replace(/^```json\n?/, '').replace(/^```\n?/, '').replace(/\n?```$/, '').trim();

    const result = JSON.parse(jsonText) as EmailAnalysis;
    return result;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error; // Re-throw to be handled by the UI
  }
};

import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResponse, IntentLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeEnquiry = async (enquiry: string): Promise<AnalysisResponse> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: enquiry,
      config: {
        systemInstruction: `You are an AI assistant for Iron Lady’s internal operations team. 
        Your job is to analyze customer enquiries for their leadership and empowerment programs.
        
        For each enquiry, you must:
        1. Classify intent level:
           - High Intent (ready to join, asking for payment details, asking for start date)
           - Medium Intent (interested but needs more explanation, asking about curriculum or benefits)
           - Low Intent (vague query, just browsing, checking availability far in the future)
        2. Explain briefly why.
        3. Generate a polite, professional, and empowering follow-up message in Iron Lady's tone (Confident, Visionary, Supportive).

        Return the data strictly in JSON format.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            intentLevel: {
              type: Type.STRING,
              description: 'High Intent, Medium Intent, or Low Intent',
              enum: ['High Intent', 'Medium Intent', 'Low Intent']
            },
            reasoning: {
              type: Type.STRING,
              description: 'Reason for the classification'
            },
            followUpMessage: {
              type: Type.STRING,
              description: 'The generated follow-up message'
            }
          },
          required: ['intentLevel', 'reasoning', 'followUpMessage']
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      intentLevel: result.intentLevel as IntentLevel,
      reasoning: result.reasoning,
      followUpMessage: result.followUpMessage
    };
  } catch (error) {
    console.error("Error analyzing enquiry:", error);
    throw new Error("Failed to analyze lead. Please check your network or API key.");
  }
};

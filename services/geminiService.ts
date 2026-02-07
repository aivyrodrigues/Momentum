
import { GoogleGenAI, Type } from "@google/genai";
import { WorkerSignal, ExecutiveSummary } from "../types";

// The API key is automatically provided by the environment via process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getExecutiveSummary = async (workers: WorkerSignal[]): Promise<ExecutiveSummary> => {
  const prompt = `Analyze the following worker signal data and provide a concise executive summary for an HR manager. 
  Signals: work_hours > 11 (Red Flag/Burnout), sentiment_score < 0.4 (Burnout), pr_reviews > 5 (High Performer).
  
  Worker Data:
  ${JSON.stringify(workers.map(w => ({ 
    role: w.role, 
    hours: w.workHours, 
    sentiment: w.sentimentScore, 
    prs: w.prReviews 
  })))}

  Format your response as a JSON object with:
  - headline (string): A short, punchy summary of the team status.
  - keyInsights (array of strings): 3 critical observations about burnout or performance.
  - coachingPrompts (array of strings): 2-3 specific actions the manager should take.
  - riskAssessment (string): One of "Low", "Medium", "High".
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            keyInsights: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            coachingPrompts: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            riskAssessment: { type: Type.STRING }
          },
          required: ["headline", "keyInsights", "coachingPrompts", "riskAssessment"]
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return result as ExecutiveSummary;
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      headline: "Operational Status: Manual Review Required",
      keyInsights: ["AI analysis is currently throttled or unavailable.", "High variance detected in manual signals."],
      coachingPrompts: ["Review the PR activity of the Design team manually."],
      riskAssessment: "Medium"
    };
  }
};

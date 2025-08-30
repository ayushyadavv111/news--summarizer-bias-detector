
import { GoogleGenAI, Type } from "@google/genai";
import { SummaryTone, AnalysisResult } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const TONE_INSTRUCTIONS: Record<SummaryTone, string> = {
  [SummaryTone.NEUTRAL]: "Provide a balanced, objective, and neutral summary of the main points. Focus on presenting information without interpretation or slant.",
  [SummaryTone.FACT_ONLY]: "Extract and list only the verifiable facts from the article in bullet points. Exclude all opinions, interpretations, subjective statements, and emotional language.",
  [SummaryTone.TEN_YEAR_OLD]: "Explain the main story of this article in simple, easy-to-understand language as if you were explaining it to a 10-year-old child. Use short sentences and basic vocabulary.",
};

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "The generated summary of the article, strictly following the requested tone."
    },
    biasAnalysis: {
      type: Type.OBJECT,
      properties: {
        overallTendency: {
          type: Type.STRING,
          description: "A brief, neutral assessment of the bias (e.g., 'Leans Left', 'Leans Right', 'Neutral', 'Slightly Sensationalist', 'Contains Strong Opinions')."
        },
        confidenceScore: {
          type: Type.NUMBER,
          description: "A score from 0 (no bias detected) to 10 (highly biased) representing the confidence in the bias assessment."
        },
        keyPoints: {
          type: Type.ARRAY,
          description: "A bulleted list of specific examples or reasons for the bias assessment, citing loaded language, framing, or omissions.",
          items: { type: Type.STRING }
        }
      },
      required: ["overallTendency", "confidenceScore", "keyPoints"]
    }
  },
  required: ["summary", "biasAnalysis"]
};

export const analyzeArticle = async (
  articleText: string,
  tone: SummaryTone
): Promise<AnalysisResult> => {
  const toneInstruction = TONE_INSTRUCTIONS[tone];

  const prompt = `
    You are an expert news analyst specializing in summarization and bias detection. Your task is to process the provided news article.

    Follow these instructions carefully:
    1.  **Summarize the article** based on the following tone: "${toneInstruction}".
    2.  **Analyze the article for potential bias**. Scrutinize it for loaded language, emotional appeals, opinions presented as facts, slanted framing, or significant omission of key context.
    3.  **Provide your output ONLY in the specified JSON format.** Do not include any text, markdown, or code block syntax before or after the JSON object.

    Article to analyze:
    ---
    ${articleText}
    ---
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: responseSchema,
      temperature: 0.3
    }
  });

  try {
    const jsonText = response.text.trim();
    const parsedResult = JSON.parse(jsonText);
    return parsedResult as AnalysisResult;
  } catch (error) {
    console.error("Failed to parse Gemini response:", response.text);
    throw new Error("The response from the AI was not in the expected format.");
  }
};

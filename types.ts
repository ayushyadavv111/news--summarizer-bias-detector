
export enum SummaryTone {
  NEUTRAL = 'neutral',
  FACT_ONLY = 'fact-only',
  TEN_YEAR_OLD = 'explain-to-a-10-year-old',
}

export interface BiasAnalysis {
  overallTendency: string;
  confidenceScore: number;
  keyPoints: string[];
}

export interface AnalysisResult {
  summary: string;
  biasAnalysis: BiasAnalysis;
}

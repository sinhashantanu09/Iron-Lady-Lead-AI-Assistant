
export enum IntentLevel {
  HIGH = 'High Intent',
  MEDIUM = 'Medium Intent',
  LOW = 'Low Intent'
}

export interface EnquiryAnalysis {
  id: string;
  enquiryText: string;
  intentLevel: IntentLevel;
  reasoning: string;
  followUpMessage: string;
  timestamp: Date;
}

export interface AnalysisResponse {
  intentLevel: IntentLevel;
  reasoning: string;
  followUpMessage: string;
}

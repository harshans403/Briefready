export type Priority = 'High' | 'Medium' | 'Low';
export type SourceType = 'unclear' | 'missing';
export type ChecklistType = 'confirmed' | 'pending';
export type AnalysisSource = 'gemini' | 'demo';

export interface ConfirmedRequirement {
  id: string;
  category: string;
  requirement: string;
  quote: string;
  requiresHumanReview: boolean;
  reviewNote?: string;
}

export interface UnclearRequirement {
  id: string;
  phrase: string;
  whyUnclear: string;
  clarificationNeeded: string;
  requiresHumanReview: boolean;
  reviewNote?: string;
}

export interface MissingInformation {
  id: string;
  field: string;
  relevance: string;
  status: 'Not provided';
  importance: Priority;
}

export interface HumanReviewItem {
  id: string;
  excerpt: string;
  reason: string;
}

export interface ClarificationQuestion {
  id: string;
  priority: Priority;
  sourceType: SourceType;
  relatedTopic: string;
  question: string;
}

export interface AnalysisResult {
  summary: string;
  clarityScore: number;
  confirmedRequirements: ConfirmedRequirement[];
  unclearRequirements: UnclearRequirement[];
  missingInformation: MissingInformation[];
  humanReviewItems: HumanReviewItem[];
  clarificationQuestions: ClarificationQuestion[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  type: ChecklistType;
  completed: boolean;
  sourceRef?: string;
}

export interface ProjectBrief {
  projectTitle: string;
  projectOverview: string;
  projectObjectives: string[];
  confirmedRequirements: string[];
  featuresAndFunctionality: string[];
  deliverables: string[];
  technicalRequirements: string;
  responsibilities: string;
  timeline: string;
  constraints: string;
  pendingDecisions: string[];
  checklist: ChecklistItem[];
  clarificationQuestions: ClarificationQuestion[];
}

export interface AnalysisMeta {
  model: string;
  analyzedAt: string;
  source: AnalysisSource;
}

export interface BriefMeta {
  model: string;
  generatedAt: string;
  source: AnalysisSource;
}

export interface HealthStatus {
  status: string;
  aiConfigured: boolean;
  model: string;
  timestamp: string;
}

export interface ApiErrorInfo {
  code:
    | 'MISSING_API_KEY'
    | 'INVALID_API_KEY'
    | 'INVALID_INPUT'
    | 'QUOTA_EXCEEDED'
    | 'INVALID_AI_RESPONSE'
    | 'NETWORK_ERROR'
    | 'API_ERROR'
    | 'SERVER_ERROR'
    | 'NOT_FOUND';
  message: string;
}

export interface BriefReadySessionRecord {
  id: string;
  originalRequest: string;
  analysis: AnalysisResult;
  analysisMeta: AnalysisMeta;
  brief: ProjectBrief | null;
  originalBrief: ProjectBrief | null;
  briefMeta: BriefMeta | null;
  savedAt: string | null;
}

export const MAX_REQUEST_CHARS = 20000;
export const MIN_REQUEST_CHARS = 15;

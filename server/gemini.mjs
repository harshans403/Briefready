import { GoogleGenAI, Type } from '@google/genai';
import {
  AnalysisResultSchema,
  ProjectBriefSchema,
  enforceAnalysisGuardrails,
  enforceBriefGuardrails,
} from './schema.mjs';

const DEFAULT_MODEL = 'gemini-2.5-flash';

export class BriefReadyAIError extends Error {
  constructor(code, message, status = 500, details = undefined) {
    super(message);
    this.name = 'BriefReadyAIError';
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

export function isGeminiConfigured() {
  const key = process.env.GEMINI_API_KEY?.trim();
  return Boolean(key && key !== 'your_gemini_api_key_here');
}

export function getGeminiModelName() {
  return process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
}

function getClient() {
  if (!isGeminiConfigured()) {
    throw new BriefReadyAIError(
      'MISSING_API_KEY',
      'Google Gemini API key is not configured on the server. Add GEMINI_API_KEY to your .env file and restart the server to run real AI analysis.',
      503
    );
  }
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY.trim() });
}

const ANALYSIS_SYSTEM_INSTRUCTION = `You are BriefReady, a precision requirements analyst that helps freelancers, developers, and agencies analyze raw, incomplete client project requests.

MANDATORY ACCURACY RULES — NEVER VIOLATE THESE:
1. Never invent project requirements.
2. Never classify an assumption, inference, or industry norm as "confirmed".
3. Every item in "confirmedRequirements" MUST include an EXACT verbatim supporting quotation copied directly from the original client request (do NOT paraphrase quotes).
4. Every item in "unclearRequirements" MUST preserve the EXACT vague or ambiguous wording copied verbatim from the original client request (examples: "modern", "simple", "user-friendly", "fast", "professional", "attractive", "ASAP", "high quality", "soon", "nice", "good", "cheap", "scalable", "payment options").
5. Every item in "missingInformation" MUST represent important information genuinely NOT provided in the request AND relevant to this specific project type. Do NOT blindly list irrelevant boilerplate fields. Always set "status" to "Not provided".
6. If any part of the client request is ambiguous, contradictory, or cannot be confidently classified as confirmed or unclear, add it to "humanReviewItems" and set "requiresHumanReview": true.
7. Never invent deadlines, budgets, page counts, tech stacks, platforms, or responsibilities.
8. Preserve the meaning of the client's original message without altering or expanding it.
9. Be concise, objective, professional, and strictly grounded in the text provided.
10. Generate "clarificationQuestions" ordered by priority (High, Medium, Low), directly tied to the unclear and missing items found. Questions must be short, polite, clear, and ready to send to a client via email or WhatsApp.

For "clarityScore" (0 to 100): estimate objectively how actionable and unambiguous the original request is based strictly on how much concrete detail is stated versus missing or vague.`;

const BRIEF_SYSTEM_INSTRUCTION = `You are BriefReady, a precision project brief generator for freelancers, developers, and agencies.

MANDATORY ACCURACY RULES — NEVER VIOLATE THESE:
1. Build the project brief STRICTLY using the confirmed requirements and verified facts from the provided original request and analysis.
2. NEVER invent features, budgets, deadlines, tech stacks, page counts, hosting choices, or responsibilities.
3. For "technicalRequirements", "responsibilities", "timeline", and "constraints": if not explicitly stated in the original request, write EXACTLY: "To be confirmed."
4. For "projectOverview": summarize only what the client explicitly requested, without adding assumptions or marketing fluff.
5. For "projectObjectives": list only objectives explicitly stated or directly implied by explicit wording (e.g., if the client asks for "an e-commerce website... with payment options", objectives should stick strictly to building an e-commerce site and supporting payments — never invent conversion targets or KPIs). If none are stated, return an empty array.
6. For "featuresAndFunctionality" and "deliverables": list ONLY explicitly confirmed items. Never turn missing information into deliverables.
7. For "pendingDecisions": list every unresolved unclear requirement and missing information item that needs client confirmation before work starts.
8. For "checklist":
   - Use type "confirmed" ONLY for tasks strictly derived from explicitly confirmed requirements (e.g., "Develop an e-commerce website").
   - Use type "pending" for confirmation tasks tied to missing/unclear items (e.g., "Confirm the number of pages with the client", "Confirm expected delivery date").
   - NEVER mark a missing or unclear detail as type "confirmed".
   - Always set "completed" to false.
9. Keep language crisp, professional, and ready to share with a client.
10. Do NOT invent filler text.`;

const analysisResponseSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: 'Concise 2-3 sentence objective summary of what is clear, vague, and missing.',
    },
    clarityScore: {
      type: Type.NUMBER,
      description: 'Clarity score from 0 to 100 based strictly on concrete details vs gaps.',
    },
    confirmedRequirements: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          category: {
            type: Type.STRING,
            description:
              'e.g. Project Type, Feature, Deliverable, Date, Responsibility, Constraint, Platform, Audience',
          },
          requirement: {
            type: Type.STRING,
            description: 'Clear description of what the client explicitly requested.',
          },
          quote: {
            type: Type.STRING,
            description: 'EXACT verbatim substring from the original client message.',
          },
          requiresHumanReview: { type: Type.BOOLEAN },
          reviewNote: { type: Type.STRING },
        },
        required: ['id', 'category', 'requirement', 'quote', 'requiresHumanReview'],
      },
    },
    unclearRequirements: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          phrase: {
            type: Type.STRING,
            description: 'EXACT vague or ambiguous phrase verbatim from the original message.',
          },
          whyUnclear: { type: Type.STRING },
          clarificationNeeded: { type: Type.STRING },
          requiresHumanReview: { type: Type.BOOLEAN },
          reviewNote: { type: Type.STRING },
        },
        required: ['id', 'phrase', 'whyUnclear', 'clarificationNeeded', 'requiresHumanReview'],
      },
    },
    missingInformation: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          field: { type: Type.STRING },
          relevance: { type: Type.STRING },
          status: { type: Type.STRING, enum: ['Not provided'] },
          importance: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
        },
        required: ['id', 'field', 'relevance', 'status', 'importance'],
      },
    },
    humanReviewItems: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          excerpt: { type: Type.STRING },
          reason: { type: Type.STRING },
        },
        required: ['id', 'excerpt', 'reason'],
      },
    },
    clarificationQuestions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          priority: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
          sourceType: { type: Type.STRING, enum: ['unclear', 'missing'] },
          relatedTopic: { type: Type.STRING },
          question: { type: Type.STRING },
        },
        required: ['id', 'priority', 'sourceType', 'relatedTopic', 'question'],
      },
    },
  },
  required: [
    'summary',
    'clarityScore',
    'confirmedRequirements',
    'unclearRequirements',
    'missingInformation',
    'humanReviewItems',
    'clarificationQuestions',
  ],
};

const briefResponseSchema = {
  type: Type.OBJECT,
  properties: {
    projectTitle: { type: Type.STRING },
    projectOverview: { type: Type.STRING },
    projectObjectives: { type: Type.ARRAY, items: { type: Type.STRING } },
    confirmedRequirements: { type: Type.ARRAY, items: { type: Type.STRING } },
    featuresAndFunctionality: { type: Type.ARRAY, items: { type: Type.STRING } },
    deliverables: { type: Type.ARRAY, items: { type: Type.STRING } },
    technicalRequirements: { type: Type.STRING },
    responsibilities: { type: Type.STRING },
    timeline: { type: Type.STRING },
    constraints: { type: Type.STRING },
    pendingDecisions: { type: Type.ARRAY, items: { type: Type.STRING } },
    checklist: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          text: { type: Type.STRING },
          type: { type: Type.STRING, enum: ['confirmed', 'pending'] },
          completed: { type: Type.BOOLEAN },
          sourceRef: { type: Type.STRING },
        },
        required: ['id', 'text', 'type', 'completed'],
      },
    },
    clarificationQuestions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          priority: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
          sourceType: { type: Type.STRING, enum: ['unclear', 'missing'] },
          relatedTopic: { type: Type.STRING },
          question: { type: Type.STRING },
        },
        required: ['id', 'priority', 'sourceType', 'relatedTopic', 'question'],
      },
    },
  },
  required: [
    'projectTitle',
    'projectOverview',
    'projectObjectives',
    'confirmedRequirements',
    'featuresAndFunctionality',
    'deliverables',
    'technicalRequirements',
    'responsibilities',
    'timeline',
    'constraints',
    'pendingDecisions',
    'checklist',
    'clarificationQuestions',
  ],
};

function mapProviderError(error) {
  if (error instanceof BriefReadyAIError) return error;

  const message = String(error?.message || error || '');
  const status = error?.status || error?.statusCode;
  const lower = message.toLowerCase();

  if (
    status === 429 ||
    lower.includes('quota') ||
    lower.includes('resource_exhausted') ||
    lower.includes('rate limit')
  ) {
    return new BriefReadyAIError(
      'QUOTA_EXCEEDED',
      'Gemini API quota or rate limit exceeded. Please wait a moment and try again, or check your Google AI Studio billing and quota settings.',
      429
    );
  }

  if (
    status === 401 ||
    status === 403 ||
    lower.includes('api key not valid') ||
    lower.includes('api_key_invalid') ||
    lower.includes('permission denied') ||
    lower.includes('unauthorized')
  ) {
    return new BriefReadyAIError(
      'INVALID_API_KEY',
      'The configured Gemini API key was rejected. Verify GEMINI_API_KEY in your server .env file and restart the server.',
      401
    );
  }

  if (
    lower.includes('fetch failed') ||
    lower.includes('enotfound') ||
    lower.includes('econnrefused') ||
    lower.includes('etimedout') ||
    lower.includes('network')
  ) {
    return new BriefReadyAIError(
      'NETWORK_ERROR',
      'Could not reach the Google Gemini API due to a network error. Please check your internet connection and try again.',
      502
    );
  }

  return new BriefReadyAIError(
    'API_ERROR',
    'The AI service failed to process your request. Please try again in a moment.',
    502
  );
}

function parseJsonResponse(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    throw new BriefReadyAIError(
      'INVALID_AI_RESPONSE',
      'The AI model returned an empty response. Please try again.',
      502
    );
  }

  const trimmed = rawText.trim();
  const withoutFences = trimmed
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/, '')
    .trim();

  try {
    return JSON.parse(withoutFences);
  } catch {
    throw new BriefReadyAIError(
      'INVALID_AI_RESPONSE',
      'The AI model returned malformed JSON that could not be safely validated. Please try analysing the request again.',
      502
    );
  }
}

export async function analyzeClientRequest(requestText) {
  const ai = getClient();
  const model = getGeminiModelName();

  let response;
  try {
    response = await ai.models.generateContent({
      model,
      contents: `Analyse the following original client project request strictly according to the accuracy rules. Do NOT modify or invent anything.\n\nORIGINAL CLIENT REQUEST:\n"""\n${requestText}\n"""`,
      config: {
        systemInstruction: ANALYSIS_SYSTEM_INSTRUCTION,
        temperature: 0.1,
        responseMimeType: 'application/json',
        responseSchema: analysisResponseSchema,
      },
    });
  } catch (err) {
    throw mapProviderError(err);
  }

  const parsedJson = parseJsonResponse(response?.text);
  const validated = AnalysisResultSchema.safeParse(parsedJson);

  if (!validated.success) {
    throw new BriefReadyAIError(
      'INVALID_AI_RESPONSE',
      'The AI response did not match the required structured format and was rejected for accuracy safety. Please try again.',
      502,
      validated.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`)
    );
  }

  const guarded = enforceAnalysisGuardrails(requestText, validated.data);

  return {
    analysis: guarded,
    meta: {
      model,
      analyzedAt: new Date().toISOString(),
      source: 'gemini',
    },
  };
}

export async function generateProjectBrief(originalRequest, analysis) {
  const ai = getClient();
  const model = getGeminiModelName();

  const promptPayload = JSON.stringify(
    {
      originalRequest,
      confirmedRequirements: analysis.confirmedRequirements,
      unclearRequirements: analysis.unclearRequirements,
      missingInformation: analysis.missingInformation,
      humanReviewItems: analysis.humanReviewItems,
    },
    null,
    2
  );

  let response;
  try {
    response = await ai.models.generateContent({
      model,
      contents: `Generate a structured, factual project brief, deliverables checklist, and prioritised client clarification questions using ONLY the confirmed information below. Write "To be confirmed." for any unprovided section.\n\nINPUT DATA:\n${promptPayload}`,
      config: {
        systemInstruction: BRIEF_SYSTEM_INSTRUCTION,
        temperature: 0.1,
        responseMimeType: 'application/json',
        responseSchema: briefResponseSchema,
      },
    });
  } catch (err) {
    throw mapProviderError(err);
  }

  const parsedJson = parseJsonResponse(response?.text);
  const validated = ProjectBriefSchema.safeParse(parsedJson);

  if (!validated.success) {
    throw new BriefReadyAIError(
      'INVALID_AI_RESPONSE',
      'The generated brief did not match the required structure and was rejected for safety. Please try again.',
      502,
      validated.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`)
    );
  }

  const guarded = enforceBriefGuardrails(validated.data, analysis.clarificationQuestions);

  return {
    brief: guarded,
    meta: {
      model,
      generatedAt: new Date().toISOString(),
      source: 'gemini',
    },
  };
}

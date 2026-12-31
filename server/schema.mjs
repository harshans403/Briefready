import { z } from 'zod';

export const MAX_REQUEST_CHARS = 20000;
export const MIN_REQUEST_CHARS = 15;

export const AnalyzeInputSchema = z.object({
  requestText: z
    .string({ required_error: 'Please enter a client project request.' })
    .transform((val) => val)
    .refine((val) => val.trim().length > 0, {
      message: 'Project request cannot be empty. Please paste your client message.',
    })
    .refine((val) => val.trim().length >= MIN_REQUEST_CHARS, {
      message: `Please provide at least ${MIN_REQUEST_CHARS} characters so the AI has enough context to analyse.`,
    })
    .refine((val) => val.length <= MAX_REQUEST_CHARS, {
      message: `Request exceeds the maximum allowed length of ${MAX_REQUEST_CHARS.toLocaleString()} characters.`,
    }),
});

export const ConfirmedRequirementSchema = z.object({
  id: z.string().min(1),
  category: z.string().min(1),
  requirement: z.string().min(1),
  quote: z.string().min(1),
  requiresHumanReview: z.boolean().default(false),
  reviewNote: z.string().optional().default(''),
});

export const UnclearRequirementSchema = z.object({
  id: z.string().min(1),
  phrase: z.string().min(1),
  whyUnclear: z.string().min(1),
  clarificationNeeded: z.string().min(1),
  requiresHumanReview: z.boolean().default(false),
  reviewNote: z.string().optional().default(''),
});

export const MissingInformationSchema = z.object({
  id: z.string().min(1),
  field: z.string().min(1),
  relevance: z.string().min(1),
  status: z.literal('Not provided').default('Not provided'),
  importance: z.enum(['High', 'Medium', 'Low']).default('Medium'),
});

export const ClarificationQuestionSchema = z.object({
  id: z.string().min(1),
  priority: z.enum(['High', 'Medium', 'Low']),
  sourceType: z.enum(['unclear', 'missing']),
  relatedTopic: z.string().min(1),
  question: z.string().min(1),
});

export const HumanReviewItemSchema = z.object({
  id: z.string().min(1),
  excerpt: z.string().min(1),
  reason: z.string().min(1),
});

export const AnalysisResultSchema = z.object({
  summary: z.string().min(1),
  clarityScore: z.number().min(0).max(100),
  confirmedRequirements: z.array(ConfirmedRequirementSchema),
  unclearRequirements: z.array(UnclearRequirementSchema),
  missingInformation: z.array(MissingInformationSchema),
  humanReviewItems: z.array(HumanReviewItemSchema).default([]),
  clarificationQuestions: z.array(ClarificationQuestionSchema).default([]),
});

export const BriefInputSchema = z.object({
  originalRequest: z
    .string()
    .refine((v) => v.trim().length >= MIN_REQUEST_CHARS, {
      message: 'Original client request is required to generate a project brief.',
    })
    .refine((v) => v.length <= MAX_REQUEST_CHARS, {
      message: 'Original request exceeds maximum allowed length.',
    }),
  analysis: AnalysisResultSchema,
});

export const ChecklistItemSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
  type: z.enum(['confirmed', 'pending']),
  completed: z.boolean().default(false),
  sourceRef: z.string().optional().default(''),
});

export const ProjectBriefSchema = z.object({
  projectTitle: z.string().min(1),
  projectOverview: z.string().min(1),
  projectObjectives: z.array(z.string()).default([]),
  confirmedRequirements: z.array(z.string()).default([]),
  featuresAndFunctionality: z.array(z.string()).default([]),
  deliverables: z.array(z.string()).default([]),
  technicalRequirements: z.string().min(1),
  responsibilities: z.string().min(1),
  timeline: z.string().min(1),
  constraints: z.string().min(1),
  pendingDecisions: z.array(z.string()).default([]),
  checklist: z.array(ChecklistItemSchema).default([]),
  clarificationQuestions: z.array(ClarificationQuestionSchema).default([]),
});

const TBC = 'To be confirmed.';

function normalizeForMatch(text) {
  return String(text || '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function isQuotePresentInText(originalText, quote) {
  if (!originalText || !quote) return false;
  if (originalText.includes(quote)) return true;

  const cleanedQuote = quote.replace(/^["'\u201C\u2018]+|["'\u201D\u2019]+$/g, '').trim();
  if (!cleanedQuote) return false;
  if (originalText.toLowerCase().includes(cleanedQuote.toLowerCase())) return true;

  const normOriginal = normalizeForMatch(originalText);
  const normQuote = normalizeForMatch(cleanedQuote);
  return normQuote.length >= 2 && normOriginal.includes(normQuote);
}

/**
 * Programmatically enforces accuracy rules on AI-generated analysis.
 * Any confirmed quote or unclear phrase that cannot be located verbatim
 * in the original client message is flagged for human review.
 */
export function enforceAnalysisGuardrails(originalRequest, rawAnalysis) {
  const humanReviewItems = [...(rawAnalysis.humanReviewItems || [])];

  const confirmedRequirements = rawAnalysis.confirmedRequirements.map((item, idx) => {
    const id = item.id || `conf-${idx + 1}`;
    const quoteFound = isQuotePresentInText(originalRequest, item.quote);
    if (!quoteFound) {
      const note =
        'Supporting quotation could not be matched verbatim in the original request. Please verify manually before treating as confirmed.';
      humanReviewItems.push({
        id: `review-conf-${idx + 1}`,
        excerpt: item.quote,
        reason: `Quote for "${item.requirement}" did not exactly match the source message.`,
      });
      return {
        ...item,
        id,
        requiresHumanReview: true,
        reviewNote: item.reviewNote ? `${item.reviewNote} ${note}` : note,
      };
    }
    return { ...item, id, reviewNote: item.reviewNote || '' };
  });

  const unclearRequirements = rawAnalysis.unclearRequirements.map((item, idx) => {
    const id = item.id || `unc-${idx + 1}`;
    const phraseFound = isQuotePresentInText(originalRequest, item.phrase);
    if (!phraseFound) {
      const note =
        'Quoted vague phrase could not be matched verbatim in the original request. Please verify manually.';
      return {
        ...item,
        id,
        requiresHumanReview: true,
        reviewNote: item.reviewNote ? `${item.reviewNote} ${note}` : note,
      };
    }
    return { ...item, id, reviewNote: item.reviewNote || '' };
  });

  const missingInformation = rawAnalysis.missingInformation.map((item, idx) => ({
    ...item,
    id: item.id || `miss-${idx + 1}`,
    status: 'Not provided',
  }));

  const priorityOrder = { High: 0, Medium: 1, Low: 2 };
  const clarificationQuestions = [...(rawAnalysis.clarificationQuestions || [])]
    .map((q, idx) => ({ ...q, id: q.id || `q-${idx + 1}` }))
    .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  // Recalculate a transparent, bounded clarity score if needed
  const cCount = confirmedRequirements.length;
  const uCount = unclearRequirements.length;
  const mCount = missingInformation.length;
  const totalSignals = cCount + uCount + mCount;
  const computedFallback =
    totalSignals === 0 ? 0 : Math.round((cCount / totalSignals) * 100);
  const clarityScore = Number.isFinite(rawAnalysis.clarityScore)
    ? Math.max(0, Math.min(100, Math.round(rawAnalysis.clarityScore)))
    : computedFallback;

  return {
    summary: rawAnalysis.summary.trim(),
    clarityScore,
    confirmedRequirements,
    unclearRequirements,
    missingInformation,
    humanReviewItems,
    clarificationQuestions,
  };
}

function normalizeOptionalSection(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return TBC;
  const lower = trimmed.toLowerCase();
  if (
    lower === 'none' ||
    lower === 'n/a' ||
    lower === 'not specified' ||
    lower === 'not provided' ||
    lower === 'not stated' ||
    lower === 'unknown' ||
    lower === 'tbd' ||
    lower === 'tbc'
  ) {
    return TBC;
  }
  return trimmed;
}

/**
 * Guarantees missing sections default strictly to "To be confirmed."
 * and checklist items never confuse pending items with confirmed tasks.
 */
export function enforceBriefGuardrails(rawBrief, fallbackQuestions = []) {
  const checklist = (rawBrief.checklist || []).map((item, idx) => ({
    id: item.id || `chk-${idx + 1}`,
    text: item.text.trim(),
    type: item.type === 'confirmed' ? 'confirmed' : 'pending',
    completed: false,
    sourceRef: item.sourceRef || '',
  }));

  const priorityOrder = { High: 0, Medium: 1, Low: 2 };
  const questionsSource =
    rawBrief.clarificationQuestions && rawBrief.clarificationQuestions.length > 0
      ? rawBrief.clarificationQuestions
      : fallbackQuestions;

  const clarificationQuestions = [...questionsSource]
    .map((q, idx) => ({ ...q, id: q.id || `bq-${idx + 1}` }))
    .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  return {
    projectTitle: rawBrief.projectTitle.trim() || 'Untitled Project Brief',
    projectOverview: normalizeOptionalSection(rawBrief.projectOverview),
    projectObjectives: rawBrief.projectObjectives.map((s) => s.trim()).filter(Boolean),
    confirmedRequirements: rawBrief.confirmedRequirements.map((s) => s.trim()).filter(Boolean),
    featuresAndFunctionality: rawBrief.featuresAndFunctionality
      .map((s) => s.trim())
      .filter(Boolean),
    deliverables: rawBrief.deliverables.map((s) => s.trim()).filter(Boolean),
    technicalRequirements: normalizeOptionalSection(rawBrief.technicalRequirements),
    responsibilities: normalizeOptionalSection(rawBrief.responsibilities),
    timeline: normalizeOptionalSection(rawBrief.timeline),
    constraints: normalizeOptionalSection(rawBrief.constraints),
    pendingDecisions: rawBrief.pendingDecisions.map((s) => s.trim()).filter(Boolean),
    checklist,
    clarificationQuestions,
  };
}

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AnalyzeInputSchema,
  enforceAnalysisGuardrails,
  enforceBriefGuardrails,
  isQuotePresentInText,
} from '../schema.mjs';

test('AnalyzeInputSchema rejects empty and too-short inputs', () => {
  assert.equal(AnalyzeInputSchema.safeParse({ requestText: '' }).success, false);
  assert.equal(AnalyzeInputSchema.safeParse({ requestText: '   ' }).success, false);
  assert.equal(AnalyzeInputSchema.safeParse({ requestText: 'Build site' }).success, false);
  assert.equal(
    AnalyzeInputSchema.safeParse({
      requestText: 'Build a modern e-commerce website quickly with payment options.',
    }).success,
    true
  );
});

test('isQuotePresentInText matches exact and normalized quotes', () => {
  const original = 'Need a modern e-commerce website quickly\nwith payment options.';
  assert.equal(isQuotePresentInText(original, 'e-commerce website'), true);
  assert.equal(isQuotePresentInText(original, 'quickly with payment options'), true);
  assert.equal(isQuotePresentInText(original, 'budget is $5000'), false);
});

test('enforceAnalysisGuardrails flags fabricated quotes for human review', () => {
  const original = 'Build a modern e-commerce website quickly with payment options.';
  const result = enforceAnalysisGuardrails(original, {
    summary: 'Short test request.',
    clarityScore: 30,
    confirmedRequirements: [
      {
        id: 'c1',
        category: 'Project Type',
        requirement: 'E-commerce website',
        quote: 'e-commerce website',
        requiresHumanReview: false,
      },
      {
        id: 'c2',
        category: 'Budget',
        requirement: 'Budget of $5,000',
        quote: 'budget is $5,000',
        requiresHumanReview: false,
      },
    ],
    unclearRequirements: [
      {
        id: 'u1',
        phrase: 'modern',
        whyUnclear: 'Subjective visual term.',
        clarificationNeeded: 'Share reference websites.',
        requiresHumanReview: false,
      },
    ],
    missingInformation: [
      {
        id: 'm1',
        field: 'Delivery deadline',
        relevance: 'Needed to plan sprints.',
        status: 'Not provided',
        importance: 'High',
      },
    ],
    humanReviewItems: [],
    clarificationQuestions: [
      {
        id: 'q1',
        priority: 'Low',
        sourceType: 'unclear',
        relatedTopic: 'Design style',
        question: 'Do you have design references?',
      },
      {
        id: 'q2',
        priority: 'High',
        sourceType: 'missing',
        relatedTopic: 'Timeline',
        question: 'What is the target delivery date?',
      },
    ],
  });

  assert.equal(result.confirmedRequirements[0].requiresHumanReview, false);
  assert.equal(result.confirmedRequirements[1].requiresHumanReview, true);
  assert.equal(result.humanReviewItems.length, 1);
  assert.equal(result.clarificationQuestions[0].priority, 'High');
});

test('enforceBriefGuardrails normalizes missing fields to To be confirmed.', () => {
  const brief = enforceBriefGuardrails({
    projectTitle: 'E-Commerce Website',
    projectOverview: 'Build an e-commerce website with payment options.',
    projectObjectives: ['Build an e-commerce website'],
    confirmedRequirements: ['E-commerce website'],
    featuresAndFunctionality: ['Payment options'],
    deliverables: ['E-commerce website'],
    technicalRequirements: 'Not specified',
    responsibilities: '',
    timeline: 'TBD',
    constraints: 'N/A',
    pendingDecisions: ['Confirm delivery date'],
    checklist: [
      { id: '1', text: 'Develop e-commerce website', type: 'confirmed', completed: false },
      { id: '2', text: 'Confirm delivery date', type: 'pending', completed: false },
    ],
    clarificationQuestions: [],
  });

  assert.equal(brief.technicalRequirements, 'To be confirmed.');
  assert.equal(brief.responsibilities, 'To be confirmed.');
  assert.equal(brief.timeline, 'To be confirmed.');
  assert.equal(brief.constraints, 'To be confirmed.');
});

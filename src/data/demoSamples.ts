import type {
  AnalysisMeta,
  AnalysisResult,
  BriefMeta,
  ProjectBrief,
} from '../types/briefready';

export interface DemoSample {
  id: string;
  label: string;
  channel: string;
  requestText: string;
  analysis: AnalysisResult;
  brief: ProjectBrief;
}

/**
 * IMPORTANT: Strictly for the explicitly labelled "Demo Mode" and the
 * Landing Page example preview. Never used as a fallback when AI calls fail.
 */
export const DEMO_SAMPLES: DemoSample[] = [
  {
    id: 'ecommerce-whatsapp',
    label: 'E-Commerce Website (WhatsApp)',
    channel: 'WhatsApp Message',
    requestText:
      'Hi! We need a modern e-commerce website ASAP to sell our handmade ceramic mugs. It should be super fast, easy to use, and look professional. Customers need payment options and order tracking. Let us know when you can start!',
    analysis: {
      summary:
        'The client explicitly asks for an e-commerce website to sell handmade ceramic mugs, with payment options and order tracking. However, visual style and timeline terms ("modern", "ASAP", "super fast", "easy to use", "professional") are vague, and key operational details—such as payment gateways, product count, deadline, budget, and content ownership—are missing.',
      clarityScore: 34,
      confirmedRequirements: [
        {
          id: 'demo-c1',
          category: 'Project Type',
          requirement: 'Build an e-commerce website',
          quote: 'e-commerce website',
          requiresHumanReview: false,
        },
        {
          id: 'demo-c2',
          category: 'Product Domain',
          requirement: 'Website is intended to sell handmade ceramic mugs',
          quote: 'sell our handmade ceramic mugs',
          requiresHumanReview: false,
        },
        {
          id: 'demo-c3',
          category: 'Feature',
          requirement: 'Include customer payment functionality',
          quote: 'payment options',
          requiresHumanReview: false,
        },
        {
          id: 'demo-c4',
          category: 'Feature',
          requirement: 'Include order tracking for customers',
          quote: 'order tracking',
          requiresHumanReview: false,
        },
      ],
      unclearRequirements: [
        {
          id: 'demo-u1',
          phrase: 'modern',
          whyUnclear: 'Visual design taste is subjective and varies widely across brands.',
          clarificationNeeded:
            'Ask for 2–3 reference websites or brand style guidelines.',
          requiresHumanReview: false,
        },
        {
          id: 'demo-u2',
          phrase: 'ASAP',
          whyUnclear: 'Does not specify a firm launch date or phased delivery target.',
          clarificationNeeded: 'Confirm an exact target launch date or milestone window.',
          requiresHumanReview: false,
        },
        {
          id: 'demo-u3',
          phrase: 'super fast',
          whyUnclear: 'Performance expectation has no measurable metric or target.',
          clarificationNeeded:
            'Clarify target load expectations (e.g., Core Web Vitals or mobile speed priority).',
          requiresHumanReview: false,
        },
        {
          id: 'demo-u4',
          phrase: 'easy to use',
          whyUnclear: 'Could apply to customer checkout, admin inventory management, or both.',
          clarificationNeeded:
            'Confirm whether ease of use focuses on buyers, store admins, or both.',
          requiresHumanReview: false,
        },
        {
          id: 'demo-u5',
          phrase: 'payment options',
          whyUnclear: 'Does not state which payment gateways or currencies must be supported.',
          clarificationNeeded:
            'List specific gateways (e.g., Stripe, Razorpay, PayPal, COD) and currencies.',
          requiresHumanReview: false,
        },
      ],
      missingInformation: [
        {
          id: 'demo-m1',
          field: 'Target launch date / timeline',
          relevance: 'Required to plan sprints and confirm availability.',
          status: 'Not provided',
          importance: 'High',
        },
        {
          id: 'demo-m2',
          field: 'Estimated budget',
          relevance: 'Determines appropriate platform and custom development scope.',
          status: 'Not provided',
          importance: 'High',
        },
        {
          id: 'demo-m3',
          field: 'Number of products & pages',
          relevance: 'Affects catalog setup, filtering, and site structure.',
          status: 'Not provided',
          importance: 'High',
        },
        {
          id: 'demo-m4',
          field: 'Content & photography provider',
          relevance: 'Clarifies who supplies product photos, descriptions, and policies.',
          status: 'Not provided',
          importance: 'Medium',
        },
        {
          id: 'demo-m5',
          field: 'Shipping & order tracking provider',
          relevance: 'Determines whether third-party courier API integration is needed.',
          status: 'Not provided',
          importance: 'Medium',
        },
        {
          id: 'demo-m6',
          field: 'Hosting, domain & platform preference',
          relevance: 'Impacts technical architecture and ongoing maintenance.',
          status: 'Not provided',
          importance: 'Medium',
        },
      ],
      humanReviewItems: [
        {
          id: 'demo-r1',
          excerpt: 'Let us know when you can start!',
          reason:
            'Signals eagerness to begin, but does not confirm contract approval, deposit terms, or start date.',
        },
      ],
      clarificationQuestions: [
        {
          id: 'demo-q1',
          priority: 'High',
          sourceType: 'missing',
          relatedTopic: 'Timeline',
          question: 'What is your expected launch date for the website?',
        },
        {
          id: 'demo-q2',
          priority: 'High',
          sourceType: 'unclear',
          relatedTopic: 'Payments',
          question: 'Which payment methods and currencies should be supported at checkout?',
        },
        {
          id: 'demo-q3',
          priority: 'High',
          sourceType: 'missing',
          relatedTopic: 'Budget',
          question: 'Do you have a target budget range allocated for this project?',
        },
        {
          id: 'demo-q4',
          priority: 'High',
          sourceType: 'missing',
          relatedTopic: 'Scope',
          question: 'How many ceramic mug products and pages will the store need initially?',
        },
        {
          id: 'demo-q5',
          priority: 'Medium',
          sourceType: 'missing',
          relatedTopic: 'Order Tracking',
          question: 'Which shipping or courier service should order tracking connect with?',
        },
        {
          id: 'demo-q6',
          priority: 'Medium',
          sourceType: 'missing',
          relatedTopic: 'Content',
          question: 'Will you provide the product photos, descriptions, and legal policies?',
        },
        {
          id: 'demo-q7',
          priority: 'Low',
          sourceType: 'unclear',
          relatedTopic: 'Design Style',
          question: 'Could you share 2–3 websites whose visual style feels right to you?',
        },
      ],
    },
    brief: {
      projectTitle: 'Handmade Ceramic Mugs E-Commerce Website',
      projectOverview:
        'Build an e-commerce website to sell handmade ceramic mugs online, including customer payment options and order tracking functionality.',
      projectObjectives: [
        'Launch an e-commerce website for selling handmade ceramic mugs.',
        'Enable customers to complete purchases using payment options.',
        'Provide customers with order tracking functionality.',
      ],
      confirmedRequirements: [
        'E-commerce website tailored to selling handmade ceramic mugs.',
        'Customer payment functionality ("payment options").',
        'Order tracking functionality for customers ("order tracking").',
      ],
      featuresAndFunctionality: [
        'Online storefront for handmade ceramic mugs.',
        'Customer payment options at checkout (specific gateways to be confirmed).',
        'Customer order tracking feature (integration approach to be confirmed).',
      ],
      deliverables: [
        'E-commerce website for selling handmade ceramic mugs.',
        'Configured payment functionality (pending gateway selection).',
        'Order tracking functionality (pending fulfillment workflow confirmation).',
      ],
      technicalRequirements: 'To be confirmed.',
      responsibilities: 'To be confirmed.',
      timeline: 'To be confirmed.',
      constraints: 'To be confirmed.',
      pendingDecisions: [
        'Target launch date (request currently states "ASAP").',
        'Approved project budget range.',
        'Specific payment gateways and supported currencies.',
        'Initial number of products and required website pages.',
        'Shipping/courier integration required for order tracking.',
        'Ownership of product photography, descriptions, and brand copy.',
        'Visual design references to define "modern" and "professional".',
        'Preferred platform, hosting, and domain setup.',
      ],
      checklist: [
        {
          id: 'demo-chk-1',
          text: 'Develop the e-commerce website for handmade ceramic mugs.',
          type: 'confirmed',
          completed: false,
          sourceRef: 'e-commerce website',
        },
        {
          id: 'demo-chk-2',
          text: 'Implement explicitly requested payment functionality.',
          type: 'confirmed',
          completed: false,
          sourceRef: 'payment options',
        },
        {
          id: 'demo-chk-3',
          text: 'Implement explicitly requested customer order tracking.',
          type: 'confirmed',
          completed: false,
          sourceRef: 'order tracking',
        },
        {
          id: 'demo-chk-4',
          text: 'Confirm the exact target launch date with the client.',
          type: 'pending',
          completed: false,
        },
        {
          id: 'demo-chk-5',
          text: 'Confirm supported payment gateways and currencies.',
          type: 'pending',
          completed: false,
        },
        {
          id: 'demo-chk-6',
          text: 'Confirm initial product count and required page list.',
          type: 'pending',
          completed: false,
        },
        {
          id: 'demo-chk-7',
          text: 'Confirm who will provide product images and descriptions.',
          type: 'pending',
          completed: false,
        },
        {
          id: 'demo-chk-8',
          text: 'Confirm design references and courier tracking requirements.',
          type: 'pending',
          completed: false,
        },
      ],
      clarificationQuestions: [
        {
          id: 'demo-bq1',
          priority: 'High',
          sourceType: 'missing',
          relatedTopic: 'Timeline',
          question: 'What is your expected launch date for the website?',
        },
        {
          id: 'demo-bq2',
          priority: 'High',
          sourceType: 'unclear',
          relatedTopic: 'Payments',
          question: 'Which payment methods and currencies should be supported at checkout?',
        },
        {
          id: 'demo-bq3',
          priority: 'High',
          sourceType: 'missing',
          relatedTopic: 'Budget',
          question: 'Do you have a target budget range allocated for this project?',
        },
        {
          id: 'demo-bq4',
          priority: 'High',
          sourceType: 'missing',
          relatedTopic: 'Scope',
          question: 'How many ceramic mug products and pages will the store need initially?',
        },
        {
          id: 'demo-bq5',
          priority: 'Medium',
          sourceType: 'missing',
          relatedTopic: 'Order Tracking',
          question: 'Which shipping or courier service should order tracking connect with?',
        },
        {
          id: 'demo-bq6',
          priority: 'Medium',
          sourceType: 'missing',
          relatedTopic: 'Content',
          question: 'Will you provide the product photos, descriptions, and legal policies?',
        },
        {
          id: 'demo-bq7',
          priority: 'Low',
          sourceType: 'unclear',
          relatedTopic: 'Design Style',
          question: 'Could you share 2–3 websites whose visual style feels right to you?',
        },
      ],
    },
  },
  {
    id: 'mobile-booking-email',
    label: 'Clinic Booking App (Email)',
    channel: 'Client Email',
    requestText:
      'Hello, we run a dental clinic and want a simple mobile app for patients to book appointments and get reminders. We already have a logo. Would like it live by June 15, 2027 if possible. Let us know what it takes.',
    analysis: {
      summary:
        'The client clearly states the need for a patient appointment booking and reminder mobile app for a dental clinic, notes an existing logo, and mentions a tentative target date of June 15, 2027. Platform choice (iOS/Android), EHR integrations, reminder channels, and budget are not yet provided.',
      clarityScore: 52,
      confirmedRequirements: [
        {
          id: 'demo-b-c1',
          category: 'Project Type',
          requirement: 'Build a mobile application for a dental clinic',
          quote: 'mobile app for patients',
          requiresHumanReview: false,
        },
        {
          id: 'demo-b-c2',
          category: 'Feature',
          requirement: 'Allow patients to book appointments',
          quote: 'book appointments',
          requiresHumanReview: false,
        },
        {
          id: 'demo-b-c3',
          category: 'Feature',
          requirement: 'Send appointment reminders to patients',
          quote: 'get reminders',
          requiresHumanReview: false,
        },
        {
          id: 'demo-b-c4',
          category: 'Asset / Input',
          requirement: 'Client already possesses a clinic logo',
          quote: 'already have a logo',
          requiresHumanReview: false,
        },
        {
          id: 'demo-b-c5',
          category: 'Target Date',
          requirement: 'Tentative target launch date of June 15, 2027',
          quote: 'live by June 15, 2027 if possible',
          requiresHumanReview: true,
          reviewNote: 'Phrased as "if possible" — confirm whether this is a hard deadline.',
        },
      ],
      unclearRequirements: [
        {
          id: 'demo-b-u1',
          phrase: 'simple',
          whyUnclear: 'Different stakeholders define "simple" differently for booking flows.',
          clarificationNeeded:
            'Confirm whether rescheduling, cancellations, or dentist selection are included.',
          requiresHumanReview: false,
        },
        {
          id: 'demo-b-u2',
          phrase: 'get reminders',
          whyUnclear: 'Delivery channel is unspecified (push notification, SMS, or email).',
          clarificationNeeded: 'Clarify preferred reminder channels and timing before visits.',
          requiresHumanReview: false,
        },
      ],
      missingInformation: [
        {
          id: 'demo-b-m1',
          field: 'Target platforms (iOS, Android, or both)',
          relevance: 'Determines development stack, app store submission, and effort.',
          status: 'Not provided',
          importance: 'High',
        },
        {
          id: 'demo-b-m2',
          field: 'Existing clinic software integration',
          relevance: 'Determines whether appointment slots sync with an existing calendar/EHR.',
          status: 'Not provided',
          importance: 'High',
        },
        {
          id: 'demo-b-m3',
          field: 'Staff/admin panel requirements',
          relevance: 'Clarifies how clinic staff manage schedules and bookings.',
          status: 'Not provided',
          importance: 'High',
        },
        {
          id: 'demo-b-m4',
          field: 'Privacy / compliance expectations',
          relevance: 'Healthcare apps may require specific patient data handling.',
          status: 'Not provided',
          importance: 'High',
        },
        {
          id: 'demo-b-m5',
          field: 'Project budget range',
          relevance: 'Helps recommend MVP scope vs full custom build.',
          status: 'Not provided',
          importance: 'Medium',
        },
      ],
      humanReviewItems: [],
      clarificationQuestions: [
        {
          id: 'demo-b-q1',
          priority: 'High',
          sourceType: 'missing',
          relatedTopic: 'Platforms',
          question: 'Should the app support iOS, Android, or both platforms?',
        },
        {
          id: 'demo-b-q2',
          priority: 'High',
          sourceType: 'missing',
          relatedTopic: 'Integrations',
          question: 'Do you currently use clinic software or calendars that this app must sync with?',
        },
        {
          id: 'demo-b-q3',
          priority: 'High',
          sourceType: 'unclear',
          relatedTopic: 'Reminders',
          question: 'Should appointment reminders be sent via push notification, SMS, email, or a mix?',
        },
        {
          id: 'demo-b-q4',
          priority: 'Medium',
          sourceType: 'missing',
          relatedTopic: 'Admin Panel',
          question: 'Do clinic staff need an admin dashboard to manage schedules and patient bookings?',
        },
        {
          id: 'demo-b-q5',
          priority: 'Medium',
          sourceType: 'missing',
          relatedTopic: 'Budget',
          question: 'What budget range do you have in mind for the first version of the app?',
        },
      ],
    },
    brief: {
      projectTitle: 'Dental Clinic Patient Booking Mobile App',
      projectOverview:
        'Build a mobile application enabling dental clinic patients to book appointments and receive appointment reminders. The client will provide an existing logo, with a tentative target launch date of June 15, 2027 ("if possible").',
      projectObjectives: [
        'Enable patients to book dental clinic appointments from a mobile app.',
        'Deliver appointment reminders to patients.',
      ],
      confirmedRequirements: [
        'Mobile application for dental clinic patients.',
        'Appointment booking functionality.',
        'Appointment reminders functionality.',
        'Existing clinic logo available from client.',
        'Tentative target date: June 15, 2027 ("if possible").',
      ],
      featuresAndFunctionality: [
        'Patient appointment booking workflow.',
        'Patient appointment reminders (channel to be confirmed).',
      ],
      deliverables: [
        'Dental clinic patient mobile application (platforms to be confirmed).',
        'Appointment booking feature.',
        'Appointment reminder feature.',
      ],
      technicalRequirements: 'To be confirmed.',
      responsibilities: 'Client confirmed they already have a logo; all other responsibilities to be confirmed.',
      timeline: 'Tentative target launch date stated as June 15, 2027 ("if possible"). Final milestone schedule to be confirmed.',
      constraints: 'To be confirmed.',
      pendingDecisions: [
        'Target mobile platforms (iOS, Android, or both).',
        'Reminder delivery channels (push, SMS, email).',
        'Whether existing clinic scheduling/EHR software requires integration.',
        'Whether a staff/admin dashboard is included.',
        'Applicable patient privacy and compliance requirements.',
        'Approved budget range and confirmation of June 15, 2027 as a firm or flexible date.',
      ],
      checklist: [
        {
          id: 'demo-b-chk-1',
          text: 'Develop patient appointment booking feature.',
          type: 'confirmed',
          completed: false,
          sourceRef: 'book appointments',
        },
        {
          id: 'demo-b-chk-2',
          text: 'Implement appointment reminders feature.',
          type: 'confirmed',
          completed: false,
          sourceRef: 'get reminders',
        },
        {
          id: 'demo-b-chk-3',
          text: 'Incorporate client-supplied logo assets.',
          type: 'confirmed',
          completed: false,
          sourceRef: 'already have a logo',
        },
        {
          id: 'demo-b-chk-4',
          text: 'Confirm target platforms (iOS, Android, or both).',
          type: 'pending',
          completed: false,
        },
        {
          id: 'demo-b-chk-5',
          text: 'Confirm reminder channels and existing software integrations.',
          type: 'pending',
          completed: false,
        },
        {
          id: 'demo-b-chk-6',
          text: 'Confirm June 15, 2027 deadline flexibility and project budget.',
          type: 'pending',
          completed: false,
        },
      ],
      clarificationQuestions: [
        {
          id: 'demo-b-bq1',
          priority: 'High',
          sourceType: 'missing',
          relatedTopic: 'Platforms',
          question: 'Should the app support iOS, Android, or both platforms?',
        },
        {
          id: 'demo-b-bq2',
          priority: 'High',
          sourceType: 'missing',
          relatedTopic: 'Integrations',
          question: 'Do you currently use clinic software or calendars that this app must sync with?',
        },
        {
          id: 'demo-b-bq3',
          priority: 'High',
          sourceType: 'unclear',
          relatedTopic: 'Reminders',
          question: 'Should appointment reminders be sent via push notification, SMS, email, or a mix?',
        },
        {
          id: 'demo-b-bq4',
          priority: 'Medium',
          sourceType: 'missing',
          relatedTopic: 'Admin Panel',
          question: 'Do clinic staff need an admin dashboard to manage schedules and patient bookings?',
        },
        {
          id: 'demo-b-bq5',
          priority: 'Medium',
          sourceType: 'missing',
          relatedTopic: 'Budget',
          question: 'What budget range do you have in mind for the first version of the app?',
        },
      ],
    },
  },
];

export function createDemoMeta(): { analysisMeta: AnalysisMeta; briefMeta: BriefMeta } {
  const now = new Date().toISOString();
  return {
    analysisMeta: {
      model: 'demo-sample (not AI)',
      analyzedAt: now,
      source: 'demo',
    },
    briefMeta: {
      model: 'demo-sample (not AI)',
      generatedAt: now,
      source: 'demo',
    },
  };
}

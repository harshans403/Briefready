import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Sparkles,
  FileText,
  ClipboardCheck,
  MessageSquareQuote,
  Download,
  ShieldCheck,
  Users,
  Briefcase,
  Code2,
  Building2,
  Quote,
  Layers,
  Eye,
  XCircle,
  Play,
} from 'lucide-react';
import { DEMO_SAMPLES } from '../data/demoSamples';

interface LandingPageProps {
  onGetStarted: () => void;
  onTryDemoSample: (sampleId: string) => void;
  onSeeHowItWorks: () => void;
}

export function LandingPage({
  onGetStarted,
  onTryDemoSample,
  onSeeHowItWorks,
}: LandingPageProps) {
  const [exampleTab, setExampleTab] = useState<'confirmed' | 'unclear' | 'missing'>('confirmed');
  const exampleSample = DEMO_SAMPLES[0];

  const steps = [
    {
      num: '01',
      title: 'Paste the Client Request',
      desc: 'Copy raw messages straight from WhatsApp, Slack, email, or chat—no reformatting needed.',
      icon: MessageSquareQuote,
      accent: 'from-blue-600 to-blue-500',
    },
    {
      num: '02',
      title: 'AI Extracts Every Fact',
      desc: 'Gemini separates Confirmed Requirements (with exact quotes), Unclear wording, and Missing details.',
      icon: Sparkles,
      accent: 'from-indigo-600 to-violet-600',
    },
    {
      num: '03',
      title: 'Generate & Edit Your Brief',
      desc: 'Produce a 10-section brief where missing fields honestly say "To be confirmed." Edit freely.',
      icon: FileText,
      accent: 'from-violet-600 to-purple-600',
    },
    {
      num: '04',
      title: 'Send Questions & Export PDF',
      desc: 'Copy prioritised clarification questions, track confirmed deliverables, or download a client-ready PDF.',
      icon: Download,
      accent: 'from-blue-600 to-violet-600',
    },
  ];

  const features = [
    {
      title: 'Quote-Backed Confirmed Items',
      desc: 'Every confirmed requirement cites an exact verbatim quote from the original message—and flags mismatches for human review.',
      icon: CheckCircle2,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    },
    {
      title: 'Vague Wording Detection',
      desc: 'Catches subjective terms like "modern", "fast", "simple", or "ASAP" and explains exactly what needs clarification.',
      icon: AlertTriangle,
      color: 'text-amber-600 bg-amber-50 border-amber-100',
    },
    {
      title: 'Context-Aware Gap Finder',
      desc: 'Identifies missing details relevant to the specific project—deadlines, budget, integrations, or content owners—without guessing.',
      icon: HelpCircle,
      color: 'text-rose-600 bg-rose-50 border-rose-100',
    },
    {
      title: 'Editable 10-Section Brief',
      desc: 'Edit overview, objectives, requirements, features, deliverables, and pending decisions inline during your session.',
      icon: FileText,
      color: 'text-blue-600 bg-blue-50 border-blue-100',
    },
    {
      title: 'Side-by-Side Comparison',
      desc: 'Inspect the original request with highlighted quotes right next to the AI breakdown so nothing loses its original meaning.',
      icon: Eye,
      color: 'text-violet-600 bg-violet-50 border-violet-100',
    },
    {
      title: 'Deliverables Checklist & PDF',
      desc: 'Separates confirmed tasks from pending client confirmations, with one-click copy and polished PDF export.',
      icon: ClipboardCheck,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-100',
    },
  ];

  const audiences = [
    {
      title: 'Freelancers',
      desc: 'Stop scoping projects off a two-line WhatsApp message. Protect your hours and quote with confidence.',
      icon: Briefcase,
    },
    {
      title: 'Developers',
      desc: 'Pin down integrations, payment gateways, and technical constraints before writing code.',
      icon: Code2,
    },
    {
      title: 'Agencies',
      desc: 'Standardize client discovery calls and turn messy intake emails into review-ready briefs.',
      icon: Building2,
    },
    {
      title: 'Small Teams',
      desc: 'Keep designers, PMs, and engineers aligned on what is confirmed versus still pending.',
      icon: Users,
    },
  ];

  return (
    <div className="overflow-x-clip">
      {/* Hero Section */}
      <section
        id="home"
        className="relative border-b border-slate-200/80 bg-gradient-to-b from-white via-slate-50/70 to-slate-50"
      >
        {/* Subtle decorative background accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[520px] overflow-hidden"
        >
          <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
          <div className="absolute top-12 right-1/4 h-72 w-72 rounded-full bg-violet-100/60 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-3.5 py-1 text-xs font-semibold text-blue-700 shadow-xs">
                <Sparkles className="h-3.5 w-3.5" />
                Powered by Google Gemini • Zero Assumptions Policy
              </div>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                Stop Guessing.{' '}
                <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                  Start Building with Clarity.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Turn confusing client messages into structured project briefs with
                AI. Identify confirmed requirements, detect missing information and
                ask the right questions before starting your project.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onGetStarted}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition hover:from-blue-700 hover:to-violet-700 hover:shadow-lg"
                >
                  Analyse a Request
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onSeeHowItWorks}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-xs transition hover:border-slate-400 hover:bg-slate-50"
                >
                  See How It Works
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Quote-verified requirements
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-blue-600" />
                  No invented deadlines or budgets
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Download className="h-4 w-4 text-violet-600" />
                  Editable brief & PDF export
                </span>
              </div>
            </div>

            {/* Hero live-style illustrative card */}
            <div className="lg:col-span-6">
              <div className="card-surface relative overflow-hidden p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-xs font-semibold text-slate-500">
                      Example Request Analysis
                    </span>
                  </div>
                  <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                    Sample Preview
                  </span>
                </div>

                {/* Incoming messy message */}
                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Incoming WhatsApp Message
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    &ldquo;Hi! We need a{' '}
                    <span className="rounded bg-amber-100 px-1 py-0.5 font-medium text-amber-900">
                      modern
                    </span>{' '}
                    <span className="rounded bg-emerald-100 px-1 py-0.5 font-medium text-emerald-900">
                      e-commerce website
                    </span>{' '}
                    <span className="rounded bg-amber-100 px-1 py-0.5 font-medium text-amber-900">
                      ASAP
                    </span>{' '}
                    to sell handmade ceramic mugs with{' '}
                    <span className="rounded bg-emerald-100 px-1 py-0.5 font-medium text-emerald-900">
                      payment options
                    </span>{' '}
                    and{' '}
                    <span className="rounded bg-emerald-100 px-1 py-0.5 font-medium text-emerald-900">
                      order tracking
                    </span>
                    .&rdquo;
                  </p>
                </div>

                {/* Structured output buckets */}
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Confirmed (4)
                    </div>
                    <p className="mt-1.5 text-xs leading-snug text-emerald-900">
                      E-commerce site, mugs catalog, payment options, order tracking.
                    </p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Unclear (5)
                    </div>
                    <p className="mt-1.5 text-xs leading-snug text-amber-900">
                      &ldquo;modern&rdquo;, &ldquo;ASAP&rdquo;, &ldquo;super fast&rdquo;, gateways.
                    </p>
                  </div>
                  <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800">
                      <HelpCircle className="h-3.5 w-3.5" />
                      Missing (6)
                    </div>
                    <p className="mt-1.5 text-xs leading-snug text-rose-900">
                      Deadline, budget, product count, courier API, photos.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50 to-violet-50 px-4 py-3">
                  <div>
                    <div className="text-xs font-bold text-slate-900">
                      Ready to generate brief?
                    </div>
                    <div className="text-[11px] text-slate-600">
                      Unconfirmed fields default to &ldquo;To be confirmed.&rdquo;
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onTryDemoSample(exampleSample.id)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 shadow-xs ring-1 ring-blue-200 transition hover:bg-blue-50"
                  >
                    <Play className="h-3 w-3" />
                    Open Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            The Problem & The Fix
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Scope creep starts with unclear messages
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Most project misunderstandings happen before kickoff—when vague words get treated as agreed facts.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-rose-200/80 bg-white p-6 shadow-xs sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
              <XCircle className="h-3.5 w-3.5" />
              Without BriefReady
            </div>
            <h3 className="mt-4 text-xl font-bold text-slate-900">
              Guesswork, assumptions, and costly rework
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              {[
                'Clients send fragments across WhatsApp, email, and voice notes.',
                'Words like "modern", "fast", and "ASAP" mean completely different things to each person.',
                'Missing budgets, page counts, and content owners surface halfway through the build.',
                'Developers fill gaps with assumptions that turn into unpaid scope changes.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-white to-blue-50/30 p-6 shadow-xs sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              With BriefReady
            </div>
            <h3 className="mt-4 text-xl font-bold text-slate-900">
              Evidence-backed clarity before you commit
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              {[
                'Every confirmed requirement is anchored to an exact quotation from the client message.',
                'Vague phrases are preserved word-for-word with specific clarification guidance.',
                'Relevant missing information is listed honestly as "Not provided" or "To be confirmed."',
                'Prioritised client questions and an editable PDF brief help you align on day one.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-y border-slate-200/80 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-violet-600">
              How It Works
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              From raw message to project brief in 4 steps
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="card-surface card-surface-hover flex flex-col p-6"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${step.accent} text-white shadow-sm`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Features
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Built for factual accuracy, not AI fluff
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Every workflow keeps the client&apos;s original words front and center so assumptions never slip into scope.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="card-surface card-surface-hover p-6">
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${feat.color}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{feat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Example Analysis */}
      <section id="example" className="border-y border-slate-200/80 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-violet-600">
                Example Output
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                See how BriefReady breaks down a real request
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Illustrative sample output showing strict separation between confirmed quotes, vague phrases, and gaps.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onTryDemoSample(exampleSample.id)}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
            >
              Load This Sample in Demo Mode
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Left: Original */}
            <div className="card-surface p-6 lg:col-span-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <Quote className="h-3.5 w-3.5" />
                  Original Client Request
                </span>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                  {exampleSample.channel}
                </span>
              </div>
              <p className="mt-4 whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
                {exampleSample.requestText}
              </p>
              <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
                <span className="text-xs font-medium text-slate-600">Request Clarity Score</span>
                <div className="flex items-center gap-2.5">
                  <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500"
                      style={{ width: `${exampleSample.analysis.clarityScore}%` }}
                    />
                  </div>
                  <span className="font-mono text-sm font-bold text-slate-900">
                    {exampleSample.analysis.clarityScore}/100
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Tabbed Breakdown */}
            <div className="card-surface p-6 lg:col-span-7">
              <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-4">
                <button
                  type="button"
                  onClick={() => setExampleTab('confirmed')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    exampleTab === 'confirmed'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Confirmed ({exampleSample.analysis.confirmedRequirements.length})
                </button>
                <button
                  type="button"
                  onClick={() => setExampleTab('unclear')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    exampleTab === 'unclear'
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                  }`}
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Unclear ({exampleSample.analysis.unclearRequirements.length})
                </button>
                <button
                  type="button"
                  onClick={() => setExampleTab('missing')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                    exampleTab === 'missing'
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                  }`}
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  Missing ({exampleSample.analysis.missingInformation.length})
                </button>
              </div>

              <div className="mt-4 space-y-3">
                {exampleTab === 'confirmed' &&
                  exampleSample.analysis.confirmedRequirements.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900">
                          {item.requirement}
                        </span>
                        <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                          {item.category}
                        </span>
                      </div>
                      <p className="mt-1.5 font-mono text-xs text-emerald-800">
                        Supporting quote: &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                  ))}

                {exampleTab === 'unclear' &&
                  exampleSample.analysis.unclearRequirements.slice(0, 4).map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5"
                    >
                      <span className="inline-block rounded-md bg-amber-100 px-2 py-0.5 font-mono text-xs font-bold text-amber-900">
                        &ldquo;{item.phrase}&rdquo;
                      </span>
                      <p className="mt-1.5 text-xs text-slate-700">
                        <strong className="text-slate-900">Why unclear:</strong> {item.whyUnclear}
                      </p>
                      <p className="mt-1 text-xs text-amber-900">
                        <strong>Clarify:</strong> {item.clarificationNeeded}
                      </p>
                    </div>
                  ))}

                {exampleTab === 'missing' &&
                  exampleSample.analysis.missingInformation.slice(0, 4).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50/50 p-3.5"
                    >
                      <div>
                        <div className="text-sm font-semibold text-slate-900">{item.field}</div>
                        <p className="mt-0.5 text-xs text-slate-600">{item.relevance}</p>
                      </div>
                      <span className="shrink-0 rounded-md bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-800">
                        {item.status}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits & About Section */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Who It&apos;s For
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Built for people who deliver real client work
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              BriefReady keeps your discovery process transparent, structured, and grounded in what the client actually said. Unlike generic AI chatbots that invent scope to sound helpful, BriefReady runs strict server-side accuracy validation and flags anything uncertain for human review.
            </p>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Layers className="h-4 w-4 text-blue-600" />
                Our Core Accuracy Guarantee
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Every Gemini response is validated against a strict JSON schema, supporting quotations are programmatically matched against the original message, and missing details always render as <strong className="text-slate-900">&ldquo;To be confirmed.&rdquo;</strong>
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {audiences.map((aud) => {
              const Icon = aud.icon;
              return (
                <div key={aud.title} className="card-surface card-surface-hover p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-violet-50 text-blue-700 ring-1 ring-blue-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900">{aud.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{aud.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-violet-950 px-6 py-12 text-center shadow-xl sm:px-12 sm:py-16">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to clarify your next client request?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Paste a real message to run live Gemini AI analysis, or test the full editable brief workflow in clearly labelled Demo Mode.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onGetStarted}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-blue-50"
            >
              Analyse a Request
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onTryDemoSample(exampleSample.id)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              Explore Demo Mode
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

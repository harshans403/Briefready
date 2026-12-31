import { useMemo, useState } from 'react';
import { CheckCircle2, AlertTriangle, HelpCircle, Eye } from 'lucide-react';
import type { AnalysisResult } from '../types/briefready';

interface OriginalComparisonProps {
  originalRequest: string;
  analysis: AnalysisResult;
}

interface HighlightSpan {
  start: number;
  end: number;
  type: 'confirmed' | 'unclear';
  id: string;
  label: string;
}

function computeHighlightSpans(
  text: string,
  analysis: AnalysisResult
): HighlightSpan[] {
  const lowerText = text.toLowerCase();
  const rawSpans: HighlightSpan[] = [];

  analysis.unclearRequirements.forEach((item) => {
    const phrase = item.phrase.trim();
    if (phrase.length < 2) return;
    const idx = lowerText.indexOf(phrase.toLowerCase());
    if (idx !== -1) {
      rawSpans.push({
        start: idx,
        end: idx + phrase.length,
        type: 'unclear',
        id: item.id,
        label: `Unclear: "${item.phrase}"`,
      });
    }
  });

  analysis.confirmedRequirements.forEach((item) => {
    const quote = item.quote.trim();
    if (quote.length < 2) return;
    const idx = lowerText.indexOf(quote.toLowerCase());
    if (idx !== -1) {
      rawSpans.push({
        start: idx,
        end: idx + quote.length,
        type: 'confirmed',
        id: item.id,
        label: `Confirmed: ${item.requirement}`,
      });
    }
  });

  // Sort by start ascending; prefer shorter spans when overlapping so nested vague phrases stay visible
  rawSpans.sort((a, b) => {
    if (a.start !== b.start) return a.start - b.start;
    return a.end - a.start - (b.end - b.start);
  });

  const nonOverlapping: HighlightSpan[] = [];
  for (const span of rawSpans) {
    const overlaps = nonOverlapping.some(
      (existing) => span.start < existing.end && span.end > existing.start
    );
    if (!overlaps) {
      nonOverlapping.push(span);
    }
  }

  return nonOverlapping.sort((a, b) => a.start - b.start);
}

export function OriginalComparison({
  originalRequest,
  analysis,
}: OriginalComparisonProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'confirmed' | 'unclear' | 'missing'>('all');

  const spans = useMemo(
    () => computeHighlightSpans(originalRequest, analysis),
    [originalRequest, analysis]
  );

  const segments = useMemo(() => {
    const result: Array<{ text: string; span?: HighlightSpan }> = [];
    let cursor = 0;
    for (const span of spans) {
      if (span.start > cursor) {
        result.push({ text: originalRequest.slice(cursor, span.start) });
      }
      result.push({
        text: originalRequest.slice(span.start, span.end),
        span,
      });
      cursor = span.end;
    }
    if (cursor < originalRequest.length) {
      result.push({ text: originalRequest.slice(cursor) });
    }
    return result;
  }, [originalRequest, spans]);

  return (
    <div className="space-y-4 animate-fade-in-up">
      <div className="card-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
              <Eye className="h-4.5 w-4.5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Original Request vs AI Analysis
              </h3>
              <p className="text-xs text-slate-500">
                Click any item or highlighted phrase to cross-check how the original message was classified.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
            <span className="inline-flex items-center gap-1.5 text-emerald-700">
              <span className="h-3 w-3 rounded bg-emerald-200 ring-1 ring-emerald-400" />
              Confirmed Quote
            </span>
            <span className="inline-flex items-center gap-1.5 text-amber-800">
              <span className="h-3 w-3 rounded bg-amber-200 ring-1 ring-amber-400" />
              Unclear Phrase
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* LEFT: Original Client Request */}
        <div className="card-surface flex flex-col p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Left Side • Original Client Request
            </h4>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
              {spans.length} matched highlight{spans.length === 1 ? '' : 's'}
            </span>
          </div>

          <div className="mt-4 flex-1 whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-800">
            {segments.map((seg, i) => {
              if (!seg.span) {
                return <span key={i}>{seg.text}</span>;
              }
              const isSelected = activeId === seg.span.id;
              const styleClass =
                seg.span.type === 'confirmed'
                  ? isSelected
                    ? 'bg-emerald-300 text-emerald-950 ring-2 ring-emerald-600'
                    : 'bg-emerald-100 text-emerald-950 hover:bg-emerald-200'
                  : isSelected
                  ? 'bg-amber-300 text-amber-950 ring-2 ring-amber-600'
                  : 'bg-amber-100 text-amber-950 hover:bg-amber-200';

              return (
                <mark
                  key={`${seg.span.id}-${i}`}
                  onClick={() =>
                    setActiveId((prev) => (prev === seg.span!.id ? null : seg.span!.id))
                  }
                  title={seg.span.label}
                  className={`cursor-pointer rounded px-1 py-0.5 font-medium transition ${styleClass}`}
                >
                  {seg.text}
                </mark>
              );
            })}
          </div>
          <p className="mt-3 text-[11px] text-slate-500">
            Note: Where a confirmed quote and an unclear phrase overlap, the shorter vague phrase is highlighted first so ambiguity stays visible.
          </p>
        </div>

        {/* RIGHT: AI Analysis */}
        <div className="card-surface flex flex-col p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Right Side • AI Requirement Breakdown
            </h4>
            <div className="flex flex-wrap gap-1">
              {(['all', 'confirmed', 'unclear', 'missing'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold capitalize transition ${
                    filter === tab
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 max-h-[520px] space-y-3 overflow-y-auto pr-1">
            {(filter === 'all' || filter === 'confirmed') &&
              analysis.confirmedRequirements.map((item) => {
                const isSelected = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId((prev) => (prev === item.id ? null : item.id))}
                    className={`w-full rounded-xl border p-3.5 text-left transition ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-200'
                        : 'border-emerald-200 bg-emerald-50/40 hover:bg-emerald-50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Confirmed • {item.category}
                    </div>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {item.requirement}
                    </p>
                    <p className="mt-1 font-mono text-xs text-emerald-800">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </button>
                );
              })}

            {(filter === 'all' || filter === 'unclear') &&
              analysis.unclearRequirements.map((item) => {
                const isSelected = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId((prev) => (prev === item.id ? null : item.id))}
                    className={`w-full rounded-xl border p-3.5 text-left transition ${
                      isSelected
                        ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-200'
                        : 'border-amber-200 bg-amber-50/40 hover:bg-amber-50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-800">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Unclear Wording
                    </div>
                    <p className="mt-1 font-mono text-xs font-bold text-amber-950">
                      &ldquo;{item.phrase}&rdquo;
                    </p>
                    <p className="mt-1 text-xs text-slate-700">{item.whyUnclear}</p>
                  </button>
                );
              })}

            {(filter === 'all' || filter === 'missing') &&
              analysis.missingInformation.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-rose-200 bg-rose-50/35 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-rose-700">
                      <HelpCircle className="h-3.5 w-3.5" />
                      Missing ({item.importance})
                    </span>
                    <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-rose-700 ring-1 ring-rose-200">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-900">{item.field}</p>
                  <p className="mt-0.5 text-xs text-slate-600">{item.relevance}</p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import {
  Copy,
  MessageSquare,
  Plus,
  Trash2,
  Check,
} from 'lucide-react';
import type { ClarificationQuestion, Priority, SourceType } from '../types/briefready';

interface ClarificationQuestionsProps {
  questions: ClarificationQuestion[];
  onChange: (next: ClarificationQuestion[]) => void;
  onCopyAll: () => void;
  onCopyOne: (text: string) => void;
}

export function ClarificationQuestions({
  questions,
  onChange,
  onCopyAll,
  onCopyOne,
}: ClarificationQuestionsProps) {
  const [filterPriority, setFilterPriority] = useState<'All' | Priority>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [newQuestion, setNewQuestion] = useState('');
  const [newPriority, setNewPriority] = useState<Priority>('High');
  const [newSourceType, setNewSourceType] = useState<SourceType>('missing');
  const [newTopic, setNewTopic] = useState('');

  const filtered =
    filterPriority === 'All'
      ? questions
      : questions.filter((q) => q.priority === filterPriority);

  const handleCopyOne = (q: ClarificationQuestion) => {
    onCopyOne(q.question);
    setCopiedId(q.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === q.id ? null : prev));
    }, 1500);
  };

  const handleUpdate = (id: string, text: string) => {
    onChange(questions.map((q) => (q.id === id ? { ...q, question: text } : q)));
  };

  const handlePriorityChange = (id: string, priority: Priority) => {
    onChange(questions.map((q) => (q.id === id ? { ...q, priority } : q)));
  };

  const handleRemove = (id: string) => {
    onChange(questions.filter((q) => q.id !== id));
  };

  const handleAdd = () => {
    const trimmed = newQuestion.trim();
    if (!trimmed) return;
    onChange([
      ...questions,
      {
        id: `q-user-${Date.now()}`,
        priority: newPriority,
        sourceType: newSourceType,
        relatedTopic: newTopic.trim() || 'General',
        question: trimmed,
      },
    ]);
    setNewQuestion('');
    setNewTopic('');
  };

  const priorityBadge = (priority: Priority) => {
    if (priority === 'High') return 'border-rose-200 bg-rose-50 text-rose-700';
    if (priority === 'Medium') return 'border-amber-200 bg-amber-50 text-amber-800';
    return 'border-slate-200 bg-slate-100 text-slate-700';
  };

  return (
    <div className="space-y-5 animate-fade-in-up">
      <div className="card-surface p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <MessageSquare className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Client Clarification Questions ({questions.length})
              </h3>
              <p className="text-xs text-slate-500">
                Short, polite, prioritised questions ready to copy into WhatsApp or email.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCopyAll}
            disabled={questions.length === 0}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:from-blue-700 hover:to-violet-700 disabled:opacity-40"
          >
            <Copy className="h-3.5 w-3.5" />
            Copy All Questions
          </button>
        </div>

        {/* Filter pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
          {(['All', 'High', 'Medium', 'Low'] as const).map((p) => {
            const count =
              p === 'All'
                ? questions.length
                : questions.filter((q) => q.priority === p).length;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setFilterPriority(p)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  filterPriority === p
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {p} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Question list */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="card-surface p-8 text-center text-sm text-slate-500">
            No questions match the selected priority filter.
          </div>
        ) : (
          filtered.map((q, index) => (
            <div key={q.id} className="card-surface p-4 transition hover:border-slate-300">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-mono text-xs font-bold text-slate-700">
                  {index + 1}
                </span>

                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={q.priority}
                      onChange={(e) => handlePriorityChange(q.id, e.target.value as Priority)}
                      className={`rounded-md border px-2 py-0.5 text-[11px] font-bold focus:outline-none focus:ring-2 focus:ring-blue-200 ${priorityBadge(q.priority)}`}
                      aria-label="Question priority"
                    >
                      <option value="High">High Priority</option>
                      <option value="Medium">Medium Priority</option>
                      <option value="Low">Low Priority</option>
                    </select>

                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                        q.sourceType === 'missing'
                          ? 'bg-rose-50 text-rose-700'
                          : 'bg-amber-50 text-amber-800'
                      }`}
                    >
                      From {q.sourceType === 'missing' ? 'missing info' : 'unclear wording'}
                    </span>

                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      {q.relatedTopic}
                    </span>
                  </div>

                  <input
                    type="text"
                    value={q.question}
                    onChange={(e) => handleUpdate(q.id, e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div className="flex shrink-0 items-center gap-1.5 sm:pt-1">
                  <button
                    type="button"
                    onClick={() => handleCopyOne(q)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                    title="Copy this question"
                  >
                    {copiedId === q.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemove(q.id)}
                    className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                    title="Delete question"
                    aria-label="Delete question"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add custom question */}
      <div className="card-surface p-5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Add Custom Question
        </h4>
        <div className="mt-3 grid gap-2 sm:grid-cols-12">
          <input
            type="text"
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAdd();
              }
            }}
            placeholder="Write a clarification question for your client..."
            className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 sm:col-span-6"
          />
          <input
            type="text"
            value={newTopic}
            onChange={(e) => setNewTopic(e.target.value)}
            placeholder="Topic (e.g. Budget)"
            className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 sm:col-span-2"
          />
          <select
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value as Priority)}
            className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 sm:col-span-2"
            aria-label="New question priority"
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <select
            value={newSourceType}
            onChange={(e) => setNewSourceType(e.target.value as SourceType)}
            className="hidden"
            aria-hidden="true"
          >
            <option value="missing">Missing</option>
            <option value="unclear">Unclear</option>
          </select>
          <button
            type="button"
            onClick={handleAdd}
            disabled={!newQuestion.trim()}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:opacity-40 sm:col-span-2"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

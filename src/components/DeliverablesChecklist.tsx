import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  Plus,
  Trash2,
  ClipboardCheck,
} from 'lucide-react';
import type { ChecklistItem, ChecklistType } from '../types/briefready';

interface DeliverablesChecklistProps {
  items: ChecklistItem[];
  onChange: (next: ChecklistItem[]) => void;
  onCopy: () => void;
}

export function DeliverablesChecklist({
  items,
  onChange,
  onCopy,
}: DeliverablesChecklistProps) {
  const [newText, setNewText] = useState('');
  const [newType, setNewType] = useState<ChecklistType>('confirmed');

  const confirmedItems = items.filter((i) => i.type === 'confirmed');
  const pendingItems = items.filter((i) => i.type === 'pending');

  const completedCount = items.filter((i) => i.completed).length;
  const pct = items.length === 0 ? 0 : Math.round((completedCount / items.length) * 100);

  const toggleItem = (id: string) => {
    onChange(items.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item)));
  };

  const updateText = (id: string, text: string) => {
    onChange(items.map((item) => (item.id === id ? { ...item, text } : item)));
  };

  const removeItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  const handleAdd = () => {
    const trimmed = newText.trim();
    if (!trimmed) return;
    onChange([
      ...items,
      {
        id: `chk-user-${Date.now()}`,
        text: trimmed,
        type: newType,
        completed: false,
      },
    ]);
    setNewText('');
  };

  const renderGroup = (
    title: string,
    subtitle: string,
    list: ChecklistItem[],
    variant: 'confirmed' | 'pending'
  ) => {
    const isConfirmed = variant === 'confirmed';
    const Icon = isConfirmed ? CheckCircle2 : Clock;
    const headerBadge = isConfirmed
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : 'bg-amber-50 text-amber-800 border-amber-200';
    const accentBg = isConfirmed ? 'bg-emerald-50/40 border-emerald-200' : 'bg-amber-50/40 border-amber-200';

    return (
      <div className="card-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${headerBadge}`}
            >
              <Icon className="h-4 w-4" />
            </span>
            <div>
              <h4 className="text-sm font-bold text-slate-900">{title}</h4>
              <p className="text-xs text-slate-500">{subtitle}</p>
            </div>
          </div>
          <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${headerBadge}`}>
            {list.filter((i) => i.completed).length}/{list.length} done
          </span>
        </div>

        <div className="mt-3 space-y-2">
          {list.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-4 text-center text-xs text-slate-500">
              No items in this category yet.
            </div>
          ) : (
            list.map((item) => (
              <div
                key={item.id}
                className={`flex items-start gap-3 rounded-xl border p-3 transition ${accentBg}`}
              >
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleItem(item.id)}
                  className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  aria-label={`Mark "${item.text}" as ${item.completed ? 'incomplete' : 'complete'}`}
                />
                <div className="min-w-0 flex-1">
                  <input
                    type="text"
                    value={item.text}
                    onChange={(e) => updateText(item.id, e.target.value)}
                    className={`w-full rounded-md bg-transparent px-1 py-0.5 text-sm transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 ${
                      item.completed
                        ? 'text-slate-400 line-through'
                        : 'font-medium text-slate-800'
                    }`}
                  />
                  {item.sourceRef && (
                    <p className="mt-0.5 px-1 font-mono text-[11px] text-emerald-700">
                      Source quote: &ldquo;{item.sourceRef}&rdquo;
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                  aria-label="Remove checklist item"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Header & progress */}
      <div className="card-surface p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <ClipboardCheck className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-900">Deliverables Checklist</h3>
              <p className="text-xs text-slate-500">
                Confirmed tasks are strictly separated from pending client confirmations.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCopy}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <Copy className="h-3.5 w-3.5" />
            Copy Deliverables Checklist
          </button>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between text-xs font-medium text-slate-600">
            <span>Overall progress</span>
            <span className="font-mono font-bold text-slate-900">
              {completedCount} / {items.length} ({pct}%)
            </span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-blue-500 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Add new item */}
        <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4 sm:flex-row">
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAdd();
              }
            }}
            placeholder="Add a new deliverable or confirmation item..."
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
          <select
            value={newType}
            onChange={(e) => setNewType(e.target.value as ChecklistType)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
            aria-label="Checklist item type"
          >
            <option value="confirmed">Confirmed Deliverable</option>
            <option value="pending">Pending Client Confirmation</option>
          </select>
          <button
            type="button"
            onClick={handleAdd}
            disabled={!newText.trim()}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:opacity-40"
          >
            <Plus className="h-4 w-4" />
            Add Item
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {renderGroup(
          'Confirmed Deliverables',
          'Tasks explicitly backed by the client request.',
          confirmedItems,
          'confirmed'
        )}
        {renderGroup(
          'Pending Client Decisions',
          'Confirmations needed before treating as committed scope.',
          pendingItems,
          'pending'
        )}
      </div>
    </div>
  );
}

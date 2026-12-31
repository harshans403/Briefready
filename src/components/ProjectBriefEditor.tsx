import { useState } from 'react';
import {
  Save,
  Copy,
  RotateCcw,
  Download,
  Plus,
  Trash2,
  FileText,
  CheckCircle2,
  Info,
} from 'lucide-react';
import type { BriefMeta, ProjectBrief } from '../types/briefready';

interface ProjectBriefEditorProps {
  brief: ProjectBrief;
  meta: BriefMeta;
  savedAt: string | null;
  hasUnsavedChanges: boolean;
  onChange: (updated: ProjectBrief) => void;
  onSave: () => void;
  onReset: () => void;
  onCopy: () => void;
  onExportPdf: () => void;
}

interface EditableListSectionProps {
  number: string;
  title: string;
  description: string;
  items: string[];
  placeholder: string;
  emptyLabel: string;
  onChange: (nextItems: string[]) => void;
}

function EditableListSection({
  number,
  title,
  description,
  items,
  placeholder,
  emptyLabel,
  onChange,
}: EditableListSectionProps) {
  const [newItem, setNewItem] = useState('');

  const handleAdd = () => {
    const trimmed = newItem.trim();
    if (!trimmed) return;
    onChange([...items, trimmed]);
    setNewItem('');
  };

  const handleUpdate = (index: number, value: string) => {
    const next = [...items];
    next[index] = value;
    onChange(next);
  };

  const handleRemove = (index: number) => {
    onChange(items.filter((_, idx) => idx !== index));
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="font-mono text-xs font-bold text-blue-600">{number}</span>
        <h4 className="text-sm font-bold text-slate-900">{title}</h4>
      </div>
      <p className="mt-0.5 text-xs text-slate-500">{description}</p>

      <div className="mt-3 space-y-2">
        {items.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 px-3 py-2.5 text-xs italic text-slate-500">
            {emptyLabel}
          </div>
        ) : (
          items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
              <input
                type="text"
                value={item}
                onChange={(e) => handleUpdate(idx, e.target.value)}
                className="flex-1 rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm text-slate-800 transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                title="Remove item"
                aria-label={`Remove ${title} item`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>

      <div className="mt-3 flex gap-2">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleAdd();
            }
          }}
          placeholder={placeholder}
          className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
        />
        <button
          type="button"
          onClick={handleAdd}
          disabled={!newItem.trim()}
          className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 disabled:opacity-40"
        >
          <Plus className="h-3.5 w-3.5" />
          Add
        </button>
      </div>
    </div>
  );
}

export function ProjectBriefEditor({
  brief,
  meta,
  savedAt,
  hasUnsavedChanges,
  onChange,
  onSave,
  onReset,
  onCopy,
  onExportPdf,
}: ProjectBriefEditorProps) {
  const updateField = <K extends keyof ProjectBrief>(key: K, value: ProjectBrief[K]) => {
    onChange({ ...brief, [key]: value });
  };

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Toolbar */}
      <div className="card-surface p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-sm">
              <FileText className="h-5 w-5" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">
                  Editable Project Brief
                </h3>
                {meta.source === 'demo' && (
                  <span className="rounded-md border border-amber-300 bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                    DEMO DATA
                  </span>
                )}
                {hasUnsavedChanges ? (
                  <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200">
                    Unsaved edits
                  </span>
                ) : savedAt ? (
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                    <CheckCircle2 className="h-3 w-3" />
                    Saved {new Date(savedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                ) : null}
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                Edit any section directly. Unprovided information stays labelled &ldquo;To be confirmed.&rdquo;
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onSave}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-slate-800"
            >
              <Save className="h-3.5 w-3.5" />
              Save Changes
            </button>
            <button
              type="button"
              onClick={onCopy}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Copy className="h-3.5 w-3.5" />
              Copy Project Brief
            </button>
            <button
              type="button"
              onClick={onExportPdf}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:from-blue-700 hover:to-violet-700"
            >
              <Download className="h-3.5 w-3.5" />
              Export PDF
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
              title="Reset edits back to generated brief"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Brief
            </button>
          </div>
        </div>
      </div>

      {/* Note about factual integrity */}
      <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-3 text-xs text-slate-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
        <span>
          Generated strictly from confirmed details. Review every edited line before sending to your client. Changes are saved for the current session.
        </span>
      </div>

      {/* Project Title */}
      <div className="card-surface p-5">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Project Title
        </label>
        <input
          type="text"
          value={brief.projectTitle}
          onChange={(e) => updateField('projectTitle', e.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-lg font-bold text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Section 1: Overview */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-xs font-bold text-blue-600">01</span>
          <label className="text-sm font-bold text-slate-900">Project Overview</label>
        </div>
        <textarea
          value={brief.projectOverview}
          onChange={(e) => updateField('projectOverview', e.target.value)}
          rows={3}
          className="mt-2.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm leading-relaxed text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Sections 2-5: Lists */}
      <div className="grid gap-4 lg:grid-cols-2">
        <EditableListSection
          number="02"
          title="Project Objectives"
          description="Only objectives explicitly stated in the request."
          items={brief.projectObjectives}
          placeholder="Add an objective..."
          emptyLabel="To be confirmed."
          onChange={(next) => updateField('projectObjectives', next)}
        />
        <EditableListSection
          number="03"
          title="Confirmed Requirements"
          description="Verified items backed by exact client wording."
          items={brief.confirmedRequirements}
          placeholder="Add a confirmed requirement..."
          emptyLabel="To be confirmed."
          onChange={(next) => updateField('confirmedRequirements', next)}
        />
        <EditableListSection
          number="04"
          title="Features and Functionality"
          description="Confirmed features requested by the client."
          items={brief.featuresAndFunctionality}
          placeholder="Add a feature..."
          emptyLabel="To be confirmed."
          onChange={(next) => updateField('featuresAndFunctionality', next)}
        />
        <EditableListSection
          number="05"
          title="Deliverables"
          description="Confirmed outputs to be delivered."
          items={brief.deliverables}
          placeholder="Add a deliverable..."
          emptyLabel="To be confirmed."
          onChange={(next) => updateField('deliverables', next)}
        />
      </div>

      {/* Sections 6-9: Optional structured text fields */}
      <div className="grid gap-4 md:grid-cols-2">
        {[
          {
            key: 'technicalRequirements' as const,
            number: '06',
            title: 'Technical Requirements',
            hint: 'Platforms, stack, or integrations if stated.',
          },
          {
            key: 'responsibilities' as const,
            number: '07',
            title: 'Responsibilities',
            hint: 'Who supplies assets, copy, or approvals if stated.',
          },
          {
            key: 'timeline' as const,
            number: '08',
            title: 'Timeline',
            hint: 'Dates or milestones only if explicitly stated.',
          },
          {
            key: 'constraints' as const,
            number: '09',
            title: 'Constraints',
            hint: 'Budget, compliance, or other limits if stated.',
          },
        ].map((field) => {
          const isTbc = brief[field.key].trim().toLowerCase() === 'to be confirmed.';
          return (
            <div key={field.key} className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-xs font-bold text-blue-600">{field.number}</span>
                  <label className="text-sm font-bold text-slate-900">{field.title}</label>
                </div>
                {isTbc && (
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                    Unprovided
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs text-slate-500">{field.hint}</p>
              <textarea
                value={brief[field.key]}
                onChange={(e) => updateField(field.key, e.target.value)}
                rows={2}
                className={`mt-2.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm leading-relaxed focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 ${
                  isTbc ? 'bg-slate-50 italic text-slate-500' : 'bg-slate-50/50 text-slate-800'
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Section 10: Pending Decisions */}
      <EditableListSection
        number="10"
        title="Pending Decisions"
        description="Unresolved unclear phrases and missing details that require client confirmation before kickoff."
        items={brief.pendingDecisions}
        placeholder="Add a pending decision..."
        emptyLabel="No pending decisions noted."
        onChange={(next) => updateField('pendingDecisions', next)}
      />
    </div>
  );
}

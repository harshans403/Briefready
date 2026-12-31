import { ShieldCheck } from 'lucide-react';
import { Logo } from './Logo';

interface FooterProps {
  onGoHome: () => void;
  onGetStarted: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Footer({ onGoHome, onGetStarted, onNavigateSection }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo onClick={onGoHome} size="sm" />
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
              Turn Unclear Project Requests into Clear Project Briefs. Built for
              freelancers, developers, agencies, and small teams who want factual
              clarity before writing a single line of code.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50/70 px-3 py-1.5 text-xs font-medium text-blue-800">
              <ShieldCheck className="h-4 w-4 text-blue-600" />
              API keys stay strictly server-side • AI outputs require human review
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Product</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('how-it-works')}
                  className="transition hover:text-blue-600"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('features')}
                  className="transition hover:text-blue-600"
                >
                  Features
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('example')}
                  className="transition hover:text-blue-600"
                >
                  Analysed Example
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onGetStarted}
                  className="transition hover:text-blue-600"
                >
                  Open Dashboard
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Accuracy & Trust</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>No invented requirements</li>
              <li>Exact supporting quotations</li>
              <li>Explicit missing-data labels</li>
              <li>Human-in-the-loop verification</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} BriefReady. All rights reserved.</p>
          <p>
            AI-generated analyses and briefs are decision aids and must be reviewed by a human before client sign-off.
          </p>
        </div>
      </div>
    </footer>
  );
}

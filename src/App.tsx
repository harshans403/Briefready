import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { Footer } from './components/Footer';
import { Toast, type ToastMessage } from './components/Toast';

export default function App() {
  const [activeView, setActiveView] = useState<'landing' | 'dashboard'>('landing');
  const [initialDemoSampleId, setInitialDemoSampleId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const notify = useCallback((type: ToastMessage['type'], text: string) => {
    setToast({ id: Date.now(), type, text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleGoHome = () => {
    setActiveView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGetStarted = () => {
    setActiveView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTryDemoSample = (sampleId: string) => {
    setInitialDemoSampleId(sampleId);
    setActiveView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId: string) => {
    if (activeView !== 'landing') {
      setActiveView('landing');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeView={activeView}
        onGoHome={handleGoHome}
        onGetStarted={handleGetStarted}
        onNavigateSection={handleNavigateSection}
      />

      <main className="flex-1">
        {activeView === 'landing' ? (
          <LandingPage
            onGetStarted={handleGetStarted}
            onTryDemoSample={handleTryDemoSample}
            onSeeHowItWorks={() => handleNavigateSection('how-it-works')}
          />
        ) : (
          <Dashboard
            initialDemoSampleId={initialDemoSampleId}
            onClearInitialDemo={() => setInitialDemoSampleId(null)}
            onNotify={notify}
          />
        )}
      </main>

      <Footer
        onGoHome={handleGoHome}
        onGetStarted={handleGetStarted}
        onNavigateSection={handleNavigateSection}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

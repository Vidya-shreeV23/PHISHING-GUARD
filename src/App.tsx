import React, { useState, useEffect } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import AnalysisForm from './components/analysis/AnalysisForm';
import ReportSection from './components/analysis/ReportSection';
import { AnalysisReport } from './types';

function App() {
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = () => {
    setIsLoading(true);
    setReport(null);
    // Simulate API call
    setTimeout(() => {
      // In a real app, you'd fetch the report data here.
      // For now, we'll show the mock report in the ReportSection.
      setReport({} as AnalysisReport); // Using a dummy object to trigger the report view
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            <AnalysisForm onAnalyze={handleAnalyze} isLoading={isLoading} />
            <ReportSection report={report} isLoading={isLoading} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;

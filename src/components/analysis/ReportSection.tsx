import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle, Shield, FileWarning, Server, Globe, Key, Link } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import { AnalysisReport } from '@/types';

interface ReportSectionProps {
  report: AnalysisReport | null;
  isLoading: boolean;
}

const mockReport: AnalysisReport = {
  summary: {
    verdict: 'Malicious',
    riskScore: 92,
    threats: ['Phishing', 'Malware Dropper'],
  },
  details: {
    'Registrar': 'NameCheap, Inc.',
    'Creation Date': '2025-02-15',
    'IP Address': '198.51.100.24',
    'Hosting Provider': 'Contabo GmbH',
  },
  iocs: [
    { type: 'domain', value: 'evil-site.com', malicious: true },
    { type: 'ip', value: '198.51.100.24', malicious: true },
    { type: 'url', value: 'evil-site.com/payload.exe', malicious: true },
  ],
};

const VerdictIcon: React.FC<{ verdict: 'Malicious' | 'Suspicious' | 'Benign' }> = ({ verdict }) => {
  if (verdict === 'Malicious') return <AlertTriangle className="w-10 h-10 text-red-500" />;
  if (verdict === 'Suspicious') return <FileWarning className="w-10 h-10 text-yellow-500" />;
  return <CheckCircle className="w-10 h-10 text-green-500" />;
};

const IOCTypeIcon: React.FC<{ type: string }> = ({ type }) => {
    switch (type) {
        case 'domain': return <Globe className="w-4 h-4 text-muted-foreground" />;
        case 'ip': return <Server className="w-4 h-4 text-muted-foreground" />;
        case 'url': return <Link className="w-4 h-4 text-muted-foreground" />;
        default: return <Key className="w-4 h-4 text-muted-foreground" />;
    }
}

const ReportSection: React.FC<ReportSectionProps> = ({ report, isLoading }) => {
  const currentReport = report || mockReport;

  const renderSkeleton = () => (
    <Card>
      <CardHeader>
        <div className="h-8 bg-muted rounded w-1/2 animate-pulse"></div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="h-24 bg-muted rounded w-full animate-pulse"></div>
        <div className="h-32 bg-muted rounded w-full animate-pulse"></div>
        <div className="h-32 bg-muted rounded w-full animate-pulse"></div>
      </CardContent>
    </Card>
  );

  const renderReport = () => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <Card>
        <CardHeader>
          <CardTitle>Analysis Report</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Summary */}
          <Card className="bg-secondary">
            <CardHeader className="flex flex-row items-start justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Verdict</p>
                <p className={cn("text-2xl font-bold",
                    currentReport.summary.verdict === 'Malicious' && 'text-red-500',
                    currentReport.summary.verdict === 'Suspicious' && 'text-yellow-500',
                    currentReport.summary.verdict === 'Benign' && 'text-green-500'
                )}>{currentReport.summary.verdict}</p>
              </div>
              <VerdictIcon verdict={currentReport.summary.verdict} />
            </CardHeader>
            <CardContent>
                <div className="flex items-baseline gap-2">
                    <p className="text-4xl font-bold">{currentReport.summary.riskScore}</p>
                    <p className="text-muted-foreground">/ 100 Risk Score</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                    {currentReport.summary.threats.map(threat => (
                        <span key={threat} className="px-2 py-1 text-xs font-medium bg-red-900/50 text-red-400 rounded-full">{threat}</span>
                    ))}
                </div>
            </CardContent>
          </Card>

          {/* Details */}
          <Card className="bg-secondary">
            <CardHeader><CardTitle className="text-lg">Details</CardTitle></CardHeader>
            <CardContent>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {Object.entries(currentReport.details).map(([key, value]) => (
                  <div key={key} className="flex justify-between border-b border-border/50 py-1">
                    <dt className="text-muted-foreground">{key}</dt>
                    <dd className="text-foreground font-mono">{value}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>

          {/* IOCs */}
          <Card className="bg-secondary">
            <CardHeader><CardTitle className="text-lg">Indicators of Compromise (IOCs)</CardTitle></CardHeader>
            <CardContent>
                <div className="space-y-2">
                    {currentReport.iocs.map((ioc, index) => (
                        <div key={index} className="flex items-center justify-between text-sm p-2 rounded-md bg-background hover:bg-accent">
                           <div className="flex items-center gap-3">
                                <IOCTypeIcon type={ioc.type} />
                                <span className="font-mono text-muted-foreground">{ioc.value}</span>
                           </div>
                           {ioc.malicious && <span className="text-xs font-semibold text-red-500">MALICIOUS</span>}
                        </div>
                    ))}
                </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <div className="mt-8">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div key="loader" exit={{ opacity: 0 }}>{renderSkeleton()}</motion.div>
        ) : report ? (
          <motion.div key="report">{renderReport()}</motion.div>
        ) : (
          <div className="text-center py-16 border-2 border-dashed border-border rounded-lg">
            <Shield className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-2 text-sm font-medium text-foreground">Awaiting Analysis</h3>
            <p className="mt-1 text-sm text-muted-foreground">Your report will appear here once analysis is complete.</p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ReportSection;

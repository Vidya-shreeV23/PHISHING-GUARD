export type AnalysisType = 'url' | 'file' | 'email';

export interface IOC {
  type: string;
  value: string;
  malicious: boolean;
}

export interface AnalysisReport {
  summary: {
    verdict: 'Malicious' | 'Suspicious' | 'Benign';
    riskScore: number;
    threats: string[];
  };
  details: {
    [key: string]: any;
  };
  iocs: IOC[];
}

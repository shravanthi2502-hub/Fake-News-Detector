export interface GroundingSource {
  title: string;
  uri: string;
}

export interface AnalysisResult {
  content: string;
  sources: GroundingSource[];
  timestamp: string;
  inputHeadline: string;
}

export enum VerdictType {
  TRUE = 'TRUE',
  MOSTLY_TRUE = 'MOSTLY_TRUE',
  MIXED = 'MIXED',
  MISLEADING = 'MISLEADING',
  FALSE = 'FALSE',
  SATIRES = 'SATIRE'
}
export enum CandidateStatus {
  APPLIED = 'Applied',
  ATS_SCREENING = 'ATS Screening',
  HR_INTERVIEW = 'HR Interview',
  TECH_INTERVIEW = 'Technical Interview',
  OFFER = 'Offer Extended',
  HIRED = 'Hired',
  REJECTED = 'Rejected'
}

export interface Competency {
  id: string;
  name: string;
  score: number; // 1-5
  comments: string;
}

export interface ATSAnalysis {
  score: number;
  keywordsMatched: string[];
  keywordsMissing: string[];
  aiSummary: string;
  experienceMatch: number; // 0-100
  educationMatch: number; // 0-100
}

export interface InterviewData {
  interviewer: string;
  date: string;
  competencies: Competency[];
  overallComments: string;
  recommendation: 'Proceed' | 'Hold' | 'Reject';
  startupFitScore?: number; // 1-5
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  position: string;
  status: CandidateStatus;
  appliedDate: string;
  resumeUrl?: string;
  atsAnalysis?: ATSAnalysis;
  hrInterview?: InterviewData;
  techInterview?: InterviewData;
  finalScore?: number;
  tags: string[];
}

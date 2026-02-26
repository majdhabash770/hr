import { Candidate, CandidateStatus } from './types';

export const MOCK_CANDIDATES: Candidate[] = [
  {
    id: '1',
    name: 'أحمد محمد',
    email: 'ahmed@example.com',
    position: 'Software Engineer',
    status: CandidateStatus.TECH_INTERVIEW,
    appliedDate: '2024-02-15',
    tags: ['React', 'Node.js', 'Fast Learner'],
    atsAnalysis: {
      score: 85,
      keywordsMatched: ['React', 'TypeScript', 'Node.js', 'AWS'],
      keywordsMissing: ['Docker', 'Kubernetes'],
      aiSummary: 'Strong technical background with focus on modern web stacks. Highly suitable for agile startup environments.',
      experienceMatch: 90,
      educationMatch: 80
    },
    hrInterview: {
      interviewer: 'سارة العتيبي',
      date: '2024-02-20',
      competencies: [
        { id: 'c1', name: 'Communication', score: 4, comments: 'Excellent verbal skills' },
        { id: 'c2', name: 'Culture Fit', score: 5, comments: 'Perfect match for Bidayah values' },
        { id: 'c3', name: 'Commitment', score: 4, comments: 'Shows high interest' }
      ],
      overallComments: 'Very promising candidate with good soft skills.',
      recommendation: 'Proceed',
      startupFitScore: 5
    }
  },
  {
    id: '2',
    name: 'ليلى خالد',
    email: 'layla@example.com',
    position: 'HR Specialist',
    status: CandidateStatus.ATS_SCREENING,
    appliedDate: '2024-02-18',
    tags: ['Recruitment', 'People Ops'],
    atsAnalysis: {
      score: 72,
      keywordsMatched: ['Recruitment', 'Onboarding', 'HRIS'],
      keywordsMissing: ['Strategic HR', 'Payroll'],
      aiSummary: 'Solid operational HR experience. Needs more exposure to strategic planning.',
      experienceMatch: 75,
      educationMatch: 70
    }
  },
  {
    id: '3',
    name: 'ياسر علي',
    email: 'yasser@example.com',
    position: 'Project Manager',
    status: CandidateStatus.HIRED,
    appliedDate: '2024-01-10',
    tags: ['Agile', 'Leadership', 'PMP'],
    atsAnalysis: {
      score: 94,
      keywordsMatched: ['Agile', 'Scrum', 'Stakeholder Management', 'Budgeting'],
      keywordsMissing: [],
      aiSummary: 'Exceptional candidate with proven track record in high-pressure environments.',
      experienceMatch: 95,
      educationMatch: 90
    },
    hrInterview: {
      interviewer: 'سارة العتيبي',
      date: '2024-01-15',
      competencies: [
        { id: 'c1', name: 'Communication', score: 5, comments: 'Clear and concise' },
        { id: 'c2', name: 'Leadership', score: 4, comments: 'Good experience leading teams' }
      ],
      overallComments: 'Solid background.',
      recommendation: 'Proceed',
      startupFitScore: 4
    },
    techInterview: {
      interviewer: 'فهد المنصور',
      date: '2024-01-20',
      competencies: [
        { id: 't1', name: 'Technical Knowledge', score: 5, comments: 'Expert in PM methodologies' },
        { id: 't2', name: 'Problem Solving', score: 4, comments: 'Logical approach' }
      ],
      overallComments: 'Highly technical and capable.',
      recommendation: 'Proceed',
      startupFitScore: 5
    },
    finalScore: 4.5
  }
];

export const HR_COMPETENCIES = [
  'Communication Skills',
  'Culture Fit',
  'Teamwork',
  'Problem Solving',
  'Adaptability',
  'Startup Mindset (Fast-paced)',
  'Multi-tasking Ability'
];

export const TECH_COMPETENCIES = [
  'Technical Knowledge',
  'Coding/Tool Proficiency',
  'Analytical Thinking',
  'Architecture/Design',
  'Best Practices',
  'Scalability Understanding',
  'Rapid Prototyping Skills'
];

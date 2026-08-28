export type Category = 
  | 'OPEN' 
  | 'OBC' 
  | 'EWS' 
  | 'TFWS' 
  | 'SEBC' 
  | 'SC' 
  | 'ST' 
  | 'VJNT' 
  | 'DEFENCE' 
  | 'PWD';

export type University = 
  | 'SPPU' 
  | 'MU' 
  | 'DBATU' 
  | 'SU' 
  | 'RTMNU' 
  | 'SGBAU' 
  | 'BAMU' 
  | 'SRTMUN' 
  | 'OTHER';

export type CollegeAutonomy = 
  | 'Government Autonomous' 
  | 'State Autonomous' 
  | 'Private Autonomous' 
  | 'Government Aided' 
  | 'University Department' 
  | 'Unaided Private';

export interface BranchCutoff {
  OPEN: number;
  OBC: number;
  EWS: number;
  TFWS: number;
  SC: number;
  ST: number;
  VJNT?: number;
  SEBC?: number;
}

export interface CollegeBranch {
  branchCode: string; // e.g. '24510' (Computer Engineering)
  choiceCode: string; // e.g. '600624510'
  name: string; // Computer Engineering
  shortCode: string; // CS / IT / AIDS / ENTC
  totalSeats: number;
  intakeType: 'General' | 'TFWS' | 'EWS';
  round1Cutoff: BranchCutoff;
  round2Cutoff: BranchCutoff;
  round3Cutoff: BranchCutoff;
  avgPackageLPA: number;
  highestPackageLPA: number;
}

export interface College {
  id: string;
  dteCode: string; // 4-digit DTE code e.g. '6006'
  name: string;
  shortName: string;
  city: string;
  district: string;
  university: University;
  autonomy: CollegeAutonomy;
  genderAllowed: 'Co-Ed' | 'Girls Only';
  naacGrade: string;
  nirfRank?: number;
  estYear: number;
  feesPerYear: number;
  hostelAvailable: boolean;
  campusAreaAcres: number;
  website: string;
  rating: number;
  reviewCount: number;
  topRecruiters: string[];
  branches: CollegeBranch[];
  description: string;
  highlights: string[];
  bannerGradient: string;
}

export interface UserProfile {
  fullName: string;
  applicationId: string; // EN24109876
  email: string;
  mobile: string;
  gender: 'Female' | 'Male' | 'Other';
  cetPercentile: number; // 98.45
  cetRank: number; // ~3850
  pcmPercentage: number; // 92.4%
  category: Category;
  homeUniversity: University;
  quota: 'General' | 'Home University (HU)' | 'Other than Home University (OHU)' | 'All India (AI)';
  appliedTags: string[]; // ['TFWS', 'EWS']
  savedCollegeIds: string[];
  profileCompletion: number; // 85%
}

export type LikelihoodLevel = 'Safe' | 'Target' | 'Aspirational';

export interface PredictionResult {
  college: College;
  branch: CollegeBranch;
  candidatePercentile: number;
  closingPercentile: number;
  round1Cutoff: number;
  round2Cutoff: number;
  round3Cutoff: number;
  likelihood: LikelihoodLevel;
  likelihoodScore: number; // 0 to 100
  diff: number; // candidatePercentile - closingPercentile
  reason: string;
}

export interface OptionFormItem {
  id: string;
  choiceCode: string;
  collegeId: string;
  collegeName: string;
  collegeShortName: string;
  branchCode?: string;
  branchShortCode?: string;
  branchName: string;
  city: string;
  autonomy: CollegeAutonomy;
  categoryCutoff: number;
  feesPerYear: number;
  likelihood: LikelihoodLevel;
  priority: number;
}

export interface OptionForm {
  id: string;
  title: string;
  name?: string;
  round: 1 | 2 | 3;
  createdAt: string;
  lastUpdated: string;
  items: OptionFormItem[];
  notes?: string;
}

export interface CAPDocumentItem {
  id: string;
  name: string;
  category: string;
  description: string;
  mandatory: boolean;
  status: 'Verified' | 'Pending' | 'Uploaded' | 'Missing';
  issuingAuthority: string;
  validityDate?: string;
}

export interface CAPScheduleEvent {
  id: string;
  title: string;
  dateRange: string;
  status: 'Completed' | 'Active' | 'Upcoming';
  description: string;
  actionRequired?: string;
}

export interface AIChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedActions?: string[];
}

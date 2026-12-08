export type UserRole = 'INVESTOR' | 'IDEATOR' | 'EXECUTOR' | 'EXPERT';

export interface User {
    userId: number;
    name: string;
    email: string;
    role: UserRole;
    phone?: string | null;
    emailVerified?: boolean;
    phoneVerified?: boolean;
    kycStatus?: string;
    totpEnabled?: boolean;
    subscriptionPlan?: string | null;
}

export interface AuthResponse extends User {
    message: string;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface MilestoneDto {
    id: number;
    projectId: number;
    title: string;
    description: string | null;
    fundAmount: number;
    status: string;
    dueDate: string | null;
    completedAt: string | null;
}

export interface TeamMemberDto {
    id: number;
    projectId: number;
    projectTitle: string;
    executorId: number;
    executorName: string;
    skills?: string[];
    roleTitle: string;
    budget: number;
    status: string;
    joinedAt: string;
}

export interface ProjectDto {
    id: number;
    title: string;
    sector: string;
    description: string;
    fundRequired: number;
    fundedAmount?: number;
    status: string;
    aiScore: number | null;
    aiSummary: string | null;
    aiValidationReport?: string | null;
    expertScore: number | null;
    expertNotes: string | null;
    ideatorName: string;
    ideatorId: number;
    teamCount: number;
    riskLevel: string;
    riskExplanation?: string | null;
    roiPotential: string;
    targetMarket?: string | null;
    timelineMonths?: number | null;
    location?: string | null;
    requiredSkills?: string[];
    documentUrls?: string | null;
    revisionNotes?: string | null;
    milestones?: MilestoneDto[] | null;
    teamMembers?: TeamMemberDto[] | null;
    createdAt: string;
}

export interface FundRequestDto {
    id: number;
    projectId: number;
    projectName: string;
    milestoneId?: number | null;
    milestoneName: string | null;
    amountRequested: number;
    status: string;
    completionNotes?: string | null;
    evidenceUrls?: string | null;
    demoUrl?: string | null;
    aiConfidenceScore?: number | null;
    aiVerificationNotes?: string | null;
    rejectionReason?: string | null;
    requestedAt: string;
    reviewedAt?: string | null;
    ideatorName: string;
}

export interface InvestorDashboard {
    portfolioValue: number;
    totalInvested: number;
    capitalInEscrow?: number;
    capitalReleased?: number;
    projectedRoi?: number;
    subscriptionPlan?: string | null;
    subscriptionExpiry?: string | null;
    activeInvestments: number;
    pendingApprovals: number;
    monthlyChangePercent: number;
    recommendedProjects: ProjectDto[];
    pendingFundRequests: FundRequestDto[];
}

export interface TaskStep {
    step: string;
    completed: boolean;
}

export interface TaskDto {
    id: number;
    projectId: number;
    projectName: string;
    milestoneTitle: string | null;
    title: string;
    description?: string | null;
    estimatedHours?: number | null;
    requiredSkills?: string[];
    steps: string;
    status: string;
    aiGuidance: string | null;
    createdAt: string;
}

export interface EarningsResponse {
    totalEarnings: number;
    totalFees: number;
    thisMonthEarnings: number;
    availableBalance?: number;
    pendingEarnings?: number;
    completedProjects: number;
    rating: number;
    badges?: string[];
    recentEarnings: EarningItem[];
    payoutHistory?: {
        id: number;
        amount: number;
        status: string;
        reference: string;
        requestedAt: string;
    }[];
}

export interface EarningItem {
    id: number;
    amount: number;
    feeDeducted: number;
    netAmount: number;
    type: string;
    projectName: string | null;
    createdAt: string;
}

export interface PendingReviewDto {
    projectId: number;
    projectTitle: string;
    sector: string;
    description: string;
    targetMarket?: string | null;
    timelineMonths?: number | null;
    fundRequired: number;
    aiScore: number | null;
    aiSummary: string | null;
    aiValidationReport?: string | null;
    ideatorName: string;
    slaHoursRemaining?: number | null;
    submittedAt: string;
}

export interface NotificationDto {
    id: number;
    type: string;
    title: string;
    message: string;
    isRead: boolean;
    priority?: string;
    actionUrl?: string | null;
    createdAt: string;
}

export interface AiChatSession {
    id: number;
    title: string;
    sessionType: string;
    sharedWithExpert: boolean;
    projectId?: number | null;
    projectTitle?: string | null;
    projectStatus?: string | null;
    createdAt: string;
}

export interface AiChatMessage {
    id?: number;
    role: 'user' | 'assistant';
    content: string;
    createdAt?: string;
}

export interface ExecutorMatchDto {
    executorId: number;
    name: string;
    skills: string[];
    experienceLevel: string;
    matchScore: number;
    reasoning: string;
}

export interface PlatformStats {
    projectsFunded: number;
    investorsActive: number;
    executorsHired: number;
    ideasValidated: number;
    totalCapitalDeployed: number;
}

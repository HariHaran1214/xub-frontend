export type UserRole = 'INVESTOR' | 'IDEATOR' | 'EXECUTOR' | 'EXPERT';

export interface User {
    userId: number;
    name: string;
    email: string;
    role: UserRole;
}

export interface AuthResponse {
    userId: number;
    name: string;
    email: string;
    role: UserRole;
    message: string;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface ProjectDto {
    id: number;
    title: string;
    sector: string;
    description: string;
    fundRequired: number;
    status: string;
    aiScore: number | null;
    aiSummary: string | null;
    expertScore: number | null;
    expertNotes: string | null;
    ideatorName: string;
    ideatorId: number;
    teamCount: number;
    riskLevel: string;
    roiPotential: string;
    createdAt: string;
}

export interface FundRequestDto {
    id: number;
    projectId: number;
    projectName: string;
    milestoneName: string | null;
    amountRequested: number;
    status: string;
    requestedAt: string;
    ideatorName: string;
}

export interface InvestorDashboard {
    portfolioValue: number;
    totalInvested: number;
    activeInvestments: number;
    pendingApprovals: number;
    monthlyChangePercent: number;
    recommendedProjects: ProjectDto[];
    pendingFundRequests: FundRequestDto[];
}

export interface TaskDto {
    id: number;
    projectId: number;
    projectName: string;
    milestoneTitle: string | null;
    title: string;
    steps: string;
    status: string;
    aiGuidance: string | null;
    createdAt: string;
}

export interface EarningsResponse {
    totalEarnings: number;
    totalFees: number;
    thisMonthEarnings: number;
    completedProjects: number;
    rating: number;
    recentEarnings: EarningItem[];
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
    fundRequired: number;
    aiScore: number | null;
    aiSummary: string | null;
    ideatorName: string;
    submittedAt: string;
}

export interface NotificationDto {
    id: number;
    type: string;
    title: string;
    message: string;
    isRead: boolean;
    createdAt: string;
}

export interface AiChatSession {
    id: number;
    title: string;
    sessionType: string;
    sharedWithExpert: boolean;
    createdAt: string;
}

export interface ExecutorMatchDto {
    executorId: number;
    name: string;
    skills: string[];
    experienceLevel: string;
    matchScore: number;
    reasoning: string;
}

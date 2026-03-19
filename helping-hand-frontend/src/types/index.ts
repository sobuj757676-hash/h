export type CampaignUrgency = 'Completed' | 'Low' | 'Medium' | 'High' | 'Critical';

export interface Campaign {
  id: string;
  title: string;
  description: string;
  category: string;
  goalAmount: number;
  raisedAmount: number;
  donorsCount: number;
  daysLeft: number;
  image: string;
  urgency: CampaignUrgency;
}

export type DonationStatus = 'Pending' | 'Completed' | 'Failed' | 'Refunded';

export interface Donation {
  id: string;
  donorName: string;
  amount: number;
  currency: string;
  campaignId: string | null;
  campaignTitle: string;
  date: string;
  status: DonationStatus;
}

export type RequestUrgency = 'Low' | 'Medium' | 'High' | 'Critical';
export type RequestStatus = 'Submitted' | 'Under Review' | 'Verification Pending' | 'Approved' | 'Rejected' | 'Scheduled' | 'In Progress' | 'Completed' | 'Follow Up Required';

export interface BeneficiaryRequest {
  id: string;
  beneficiaryName: string;
  category: string;
  description: string;
  amountRequested: number;
  urgency: RequestUrgency;
  status: RequestStatus;
  submittedDate: string;
}

export interface DashboardAnalytics {
  monthlyDonations: { month: string; amount: number }[];
  beneficiariesByCategory: { name: string; value: number }[];
  keyMetrics: {
    totalDonations: number;
    beneficiariesHelped: number;
    activeVolunteers: number;
    ongoingEvents: number;
  };
}

export type UserRole = 'Guest' | 'Donor' | 'Beneficiary' | 'Admin' | 'Super Admin';

export interface AppState {
  role: UserRole;
  featuredCampaigns: Campaign[];
  recentDonations: Donation[];
  beneficiaryRequests: BeneficiaryRequest[];
  dashboardAnalytics: DashboardAnalytics;
}

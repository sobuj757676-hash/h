import { AppState, CampaignUrgency, RequestUrgency, RequestStatus, DonationStatus } from '../types';

export const mockFeaturedCampaigns = [
  {
    id: "camp_001",
    title: "Emergency Medical Camp - Rural Delta",
    description: "Providing urgent medical care and supplies to flood-affected families in the rural delta region.",
    category: "Healthcare",
    goalAmount: 50000,
    raisedAmount: 34500,
    donorsCount: 128,
    daysLeft: 15,
    image: "/images/campaigns/medical-camp.jpg",
    urgency: "High" as CampaignUrgency
  },
  {
    id: "camp_002",
    title: "Education for All - Scholarships 2024",
    description: "Sponsoring annual tuition and school supplies for 500 underprivileged children.",
    category: "Education",
    goalAmount: 100000,
    raisedAmount: 82000,
    donorsCount: 450,
    daysLeft: 30,
    image: "/images/campaigns/education.jpg",
    urgency: "Medium" as CampaignUrgency
  },
  {
    id: "camp_003",
    title: "Winter Relief - Blanket Distribution",
    description: "Distributing warm clothes and blankets to homeless individuals before peak winter.",
    category: "Shelter & Housing",
    goalAmount: 20000,
    raisedAmount: 21500,
    donorsCount: 85,
    daysLeft: 0,
    image: "/images/campaigns/winter-relief.jpg",
    urgency: "Completed" as CampaignUrgency
  }
];

export const mockRecentDonations = [
  {
    id: "don_1029",
    donorName: "Sarah Jenkins",
    amount: 250,
    currency: "USD",
    campaignId: "camp_001",
    campaignTitle: "Emergency Medical Camp - Rural Delta",
    date: "2024-03-15T14:30:00Z",
    status: "Completed" as DonationStatus
  },
  {
    id: "don_1030",
    donorName: "Anonymous",
    amount: 1000,
    currency: "USD",
    campaignId: "camp_002",
    campaignTitle: "Education for All - Scholarships 2024",
    date: "2024-03-15T10:15:00Z",
    status: "Completed" as DonationStatus
  },
  {
    id: "don_1031",
    donorName: "Michael Chang",
    amount: 50,
    currency: "USD",
    campaignId: null,
    campaignTitle: "General Fund",
    date: "2024-03-14T09:45:00Z",
    status: "Completed" as DonationStatus
  }
];

export const mockBeneficiaryRequests = [
  {
    id: "req_501",
    beneficiaryName: "Amina Begum",
    category: "Medical Assistance",
    description: "Funds required for urgent cataract surgery.",
    amountRequested: 300,
    urgency: "High" as RequestUrgency,
    status: "Under Review" as RequestStatus,
    submittedDate: "2024-03-10T08:00:00Z"
  },
  {
    id: "req_502",
    beneficiaryName: "Rahul Kumar",
    category: "Educational Support",
    description: "College tuition fees for final year engineering.",
    amountRequested: 1200,
    urgency: "Medium" as RequestUrgency,
    status: "Approved" as RequestStatus,
    submittedDate: "2024-03-05T11:20:00Z"
  },
  {
    id: "req_503",
    beneficiaryName: "Fatima Family",
    category: "Food Support",
    description: "Monthly grocery kit for a family of 5.",
    amountRequested: 150,
    urgency: "Critical" as RequestUrgency,
    status: "Verification Pending" as RequestStatus,
    submittedDate: "2024-03-14T16:45:00Z"
  }
];

export const mockDashboardAnalytics = {
  monthlyDonations: [
    { month: "Jan", amount: 45000 },
    { month: "Feb", amount: 52000 },
    { month: "Mar", amount: 38000 },
    { month: "Apr", amount: 61000 },
    { month: "May", amount: 59000 },
    { month: "Jun", amount: 75000 }
  ],
  beneficiariesByCategory: [
    { name: "Education", value: 400 },
    { name: "Healthcare", value: 300 },
    { name: "Food Security", value: 550 },
    { name: "Shelter", value: 150 }
  ],
  keyMetrics: {
    totalDonations: 330000,
    beneficiariesHelped: 1400,
    activeVolunteers: 125,
    ongoingEvents: 8
  }
};

export const initialAppState: AppState = {
  role: 'Guest',
  featuredCampaigns: mockFeaturedCampaigns,
  recentDonations: mockRecentDonations,
  beneficiaryRequests: mockBeneficiaryRequests,
  dashboardAnalytics: mockDashboardAnalytics,
};
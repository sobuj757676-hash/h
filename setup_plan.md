# Helping Hand Charity Management System - Frontend Setup Plan

## 1. Tech Stack Initialization

We will use Next.js (App Router), Tailwind CSS, React Context for state management, and Recharts for analytics dashboards.

Run the following commands in your terminal to initialize the environment:

```bash
# Initialize Next.js project with Tailwind CSS, TypeScript, ESLint, App Router
npx create-next-app@latest helping-hand-frontend --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

# Navigate to project directory
cd helping-hand-frontend

# Install Recharts for analytics dashboards, lucide-react for icons, and clsx/tailwind-merge for class utilities
npm install recharts lucide-react clsx tailwind-merge
```

## 2. Mock JSON Data Structures

We will place this data in `src/data/mockData.ts` to power the frontend without a backend. It will be loaded into our React Context.

### `featuredCampaigns`
```json
[
  {
    "id": "camp_001",
    "title": "Emergency Medical Camp - Rural Delta",
    "description": "Providing urgent medical care and supplies to flood-affected families in the rural delta region.",
    "category": "Healthcare",
    "goalAmount": 50000,
    "raisedAmount": 34500,
    "donorsCount": 128,
    "daysLeft": 15,
    "image": "/images/campaigns/medical-camp.jpg",
    "urgency": "High"
  },
  {
    "id": "camp_002",
    "title": "Education for All - Scholarships 2024",
    "description": "Sponsoring annual tuition and school supplies for 500 underprivileged children.",
    "category": "Education",
    "goalAmount": 100000,
    "raisedAmount": 82000,
    "donorsCount": 450,
    "daysLeft": 30,
    "image": "/images/campaigns/education.jpg",
    "urgency": "Medium"
  },
  {
    "id": "camp_003",
    "title": "Winter Relief - Blanket Distribution",
    "description": "Distributing warm clothes and blankets to homeless individuals before peak winter.",
    "category": "Shelter & Housing",
    "goalAmount": 20000,
    "raisedAmount": 21500,
    "donorsCount": 85,
    "daysLeft": 0,
    "image": "/images/campaigns/winter-relief.jpg",
    "urgency": "Completed"
  }
]
```

### `recentDonations`
```json
[
  {
    "id": "don_1029",
    "donorName": "Sarah Jenkins",
    "amount": 250,
    "currency": "USD",
    "campaignId": "camp_001",
    "campaignTitle": "Emergency Medical Camp - Rural Delta",
    "date": "2024-03-15T14:30:00Z",
    "status": "Completed"
  },
  {
    "id": "don_1030",
    "donorName": "Anonymous",
    "amount": 1000,
    "currency": "USD",
    "campaignId": "camp_002",
    "campaignTitle": "Education for All - Scholarships 2024",
    "date": "2024-03-15T10:15:00Z",
    "status": "Completed"
  },
  {
    "id": "don_1031",
    "donorName": "Michael Chang",
    "amount": 50,
    "currency": "USD",
    "campaignId": null,
    "campaignTitle": "General Fund",
    "date": "2024-03-14T09:45:00Z",
    "status": "Completed"
  }
]
```

### `beneficiaryRequests`
```json
[
  {
    "id": "req_501",
    "beneficiaryName": "Amina Begum",
    "category": "Medical Assistance",
    "description": "Funds required for urgent cataract surgery.",
    "amountRequested": 300,
    "urgency": "High",
    "status": "Under Review",
    "submittedDate": "2024-03-10T08:00:00Z"
  },
  {
    "id": "req_502",
    "beneficiaryName": "Rahul Kumar",
    "category": "Educational Support",
    "description": "College tuition fees for final year engineering.",
    "amountRequested": 1200,
    "urgency": "Medium",
    "status": "Approved",
    "submittedDate": "2024-03-05T11:20:00Z"
  },
  {
    "id": "req_503",
    "beneficiaryName": "Fatima Family",
    "category": "Food Support",
    "description": "Monthly grocery kit for a family of 5.",
    "amountRequested": 150,
    "urgency": "Critical",
    "status": "Verification Pending",
    "submittedDate": "2024-03-14T16:45:00Z"
  }
]
```

### `dashboardAnalytics`
```json
{
  "monthlyDonations": [
    { "month": "Jan", "amount": 45000 },
    { "month": "Feb", "amount": 52000 },
    { "month": "Mar", "amount": 38000 },
    { "month": "Apr", "amount": 61000 },
    { "month": "May", "amount": 59000 },
    { "month": "Jun", "amount": 75000 }
  ],
  "beneficiariesByCategory": [
    { "name": "Education", "value": 400 },
    { "name": "Healthcare", "value": 300 },
    { "name": "Food Security", "value": 550 },
    { "name": "Shelter", "value": 150 }
  ],
  "keyMetrics": {
    "totalDonations": 330000,
    "beneficiariesHelped": 1400,
    "activeVolunteers": 125,
    "ongoingEvents": 8
  }
}
```

## 3. Architecture Plan (Folder Structure)

We will use Next.js App Router. The folder structure is designed to separate the public website from the dashboard shells.

```text
helping-hand-frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Root layout with context providers
│   │   ├── page.tsx                   # Public Homepage (Hero, Impact Counter, Featured Campaigns)
│   │   ├── (public)/                  # Route group for public pages
│   │   │   ├── about/page.tsx         # About Us page
│   │   │   ├── campaigns/page.tsx     # All Campaigns list
│   │   │   ├── campaigns/[id]/page.tsx# Single Campaign detail
│   │   │   └── donate/page.tsx        # Guest Donation flow
│   │   ├── (dashboards)/              # Route group for Dashboard shells
│   │   │   ├── layout.tsx             # Shared dashboard layout (Sidebar, Header, Role Switcher)
│   │   │   ├── admin/
│   │   │   │   ├── page.tsx           # Admin Overview Dashboard
│   │   │   │   ├── donations/page.tsx # Donation Management
│   │   │   │   └── beneficiaries/page.tsx # Beneficiary Requests
│   │   │   ├── donor/
│   │   │   │   ├── page.tsx           # Donor Overview Dashboard
│   │   │   │   └── impact/page.tsx    # Impact Tracker
│   │   │   └── beneficiary/
│   │   │       ├── page.tsx           # Beneficiary Overview Dashboard
│   │   │       └── apply/page.tsx     # Submit New Request
│   ├── components/
│   │   ├── ui/                        # Reusable basic UI components (Buttons, Cards, Modals)
│   │   ├── public/                    # Components specific to public site (Hero, CampaignCard)
│   │   ├── dashboard/                 # Shared dashboard components (Sidebar, TopNav, StatCard)
│   │   └── charts/                    # Recharts wrapper components
│   ├── context/
│   │   └── AppContext.tsx             # React Context for global state (mock data, current user role)
│   ├── data/
│   │   └── mockData.ts                # Contains the generated mock JSON structures
│   ├── hooks/
│   │   └── useAppStore.ts             # Custom hook to consume AppContext
│   ├── lib/
│   │   └── utils.ts                   # Utility functions (cn for tailwind, formatting)
│   └── types/
│       └── index.ts                   # TypeScript interfaces (Campaign, Donation, Request, User)
├── public/
│   └── images/                        # Static assets placeholder
├── tailwind.config.ts                 # Tailwind configuration
└── package.json                       # Dependencies
```

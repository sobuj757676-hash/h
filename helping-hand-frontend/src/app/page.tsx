"use client";

import { useAppStore } from "@/hooks/useAppStore";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/Card";
import { Heart, Users, Globe, Target } from "lucide-react";

export default function Home() {
  const { state, setRole } = useAppStore();
  const { dashboardAnalytics, featuredCampaigns, role } = state;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Test Role Switcher (Mock Interactivity) */}
      <header className="bg-white border-b sticky top-0 z-50 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600">Helping Hand</h1>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">View as:</span>
            <select
              className="border rounded px-2 py-1 text-sm bg-gray-50"
              value={role}
              onChange={(e) => setRole(e.target.value as import("@/types").UserRole)}
            >
              <option value="Guest">Guest</option>
              <option value="Admin">Admin</option>
              <option value="Donor">Donor</option>
              <option value="Beneficiary">Beneficiary</option>
            </select>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-blue-900 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative max-w-7xl mx-auto px-4 py-24 sm:py-32 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
                Be the reason someone smiles today.
              </h2>
              <p className="text-lg leading-8 text-blue-100 mb-8">
                Join thousands of donors and volunteers making a real difference in the lives of those who need it most. Every contribution matters.
              </p>
              <div className="flex gap-4">
                <Button size="lg" className="bg-blue-500 hover:bg-blue-600 text-white border-none">
                  Donate Now
                </Button>
                <Button variant="secondary" size="lg">
                  Join as Volunteer
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Impact Counter */}
        <section className="bg-white py-16 border-b">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
              <div className="flex flex-col items-center p-4">
                <div className="p-3 bg-blue-100 rounded-full mb-4">
                  <Heart className="w-8 h-8 text-blue-600" />
                </div>
                <dt className="text-3xl font-bold text-gray-900 mb-1">
                  ${(dashboardAnalytics.keyMetrics.totalDonations / 1000).toFixed(0)}k+
                </dt>
                <dd className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  Total Donations
                </dd>
              </div>
              <div className="flex flex-col items-center p-4">
                <div className="p-3 bg-green-100 rounded-full mb-4">
                  <Users className="w-8 h-8 text-green-600" />
                </div>
                <dt className="text-3xl font-bold text-gray-900 mb-1">
                  {dashboardAnalytics.keyMetrics.beneficiariesHelped}+
                </dt>
                <dd className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  Beneficiaries Helped
                </dd>
              </div>
              <div className="flex flex-col items-center p-4">
                <div className="p-3 bg-purple-100 rounded-full mb-4">
                  <Target className="w-8 h-8 text-purple-600" />
                </div>
                <dt className="text-3xl font-bold text-gray-900 mb-1">
                  {dashboardAnalytics.keyMetrics.activeVolunteers}
                </dt>
                <dd className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  Active Volunteers
                </dd>
              </div>
              <div className="flex flex-col items-center p-4">
                <div className="p-3 bg-orange-100 rounded-full mb-4">
                  <Globe className="w-8 h-8 text-orange-600" />
                </div>
                <dt className="text-3xl font-bold text-gray-900 mb-1">
                  {dashboardAnalytics.keyMetrics.ongoingEvents}
                </dt>
                <dd className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  Ongoing Projects
                </dd>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Campaigns */}
        <section className="bg-gray-50 py-24">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Featured Campaigns
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Urgent causes that need your immediate attention and support.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCampaigns.map((campaign) => {
                const progress = Math.min(100, Math.round((campaign.raisedAmount / campaign.goalAmount) * 100));

                return (
                  <Card key={campaign.id} className="flex flex-col hover:shadow-lg transition-shadow">
                    <div className="h-48 bg-gray-200 relative">
                      {/* Image placeholder */}
                      <div className="absolute inset-0 bg-blue-100 flex items-center justify-center">
                         <span className="text-blue-400 font-medium">Campaign Image</span>
                      </div>
                      <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-xs font-semibold text-gray-700 shadow-sm">
                        {campaign.category}
                      </div>
                    </div>
                    <CardHeader>
                      <CardTitle className="line-clamp-1">{campaign.title}</CardTitle>
                      <CardDescription className="line-clamp-2 mt-2">
                        {campaign.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <div className="mt-2">
                        <div className="flex justify-between text-sm mb-2 text-gray-600 font-medium">
                          <span>${campaign.raisedAmount.toLocaleString()} raised</span>
                          <span>{progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-gray-500 mt-4">
                          <span>Goal: ${campaign.goalAmount.toLocaleString()}</span>
                          {campaign.daysLeft > 0 ? (
                            <span>{campaign.daysLeft} days left</span>
                          ) : (
                            <span className="text-green-600 font-medium">Completed</span>
                          )}
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full" disabled={campaign.daysLeft === 0}>
                        {campaign.daysLeft === 0 ? 'Goal Reached' : 'Donate Now'}
                      </Button>
                    </CardFooter>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 py-12 text-center text-gray-400">
        <p>© 2024 Helping Hand. All rights reserved.</p>
      </footer>
    </div>
  );
}
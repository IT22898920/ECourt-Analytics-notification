import DashboardCard from "../components/DashboardCard";
import { useState } from "react";

export default function Dashboard() {
  const [activeFilter, setActiveFilter] = useState("monthly");
  
  // Sample data
  const caseStatusData = [
    { status: "Filed", count: 120, color: "bg-[#981b1b]", percent: 44 },
    { status: "In Progress", count: 75, color: "bg-[#c2410c]", percent: 28 },
    { status: "Completed", count: 45, color: "bg-[#65a30d]", percent: 17 },
    { status: "On Hold", count: 30, color: "bg-[#7c2d12]", percent: 11 }
  ];
  
  const upcomingHearings = [
    { case: "Smith vs. Johnson", time: "10:00 AM", date: "Today", judge: "Judge Williams" },
    { case: "State vs. Anderson", time: "2:30 PM", date: "Tomorrow", judge: "Judge Martinez" },
    { case: "Davis vs. Corporation", time: "11:15 AM", date: "Dec 15", judge: "Judge Thompson" }
  ];

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Court Dashboard</h1>
          <p className="text-sm text-gray-600">Overview of court activities and performance metrics</p>
        </div>
        <div className="flex space-x-2">
          {["daily", "weekly", "monthly", "quarterly"].map((period) => (
            <button
              key={period}
              onClick={() => setActiveFilter(period)}
              className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                activeFilter === period
                  ? "bg-[#771d1d] text-white"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
              }`}
            >
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Welcome Message */}
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
        <h2 className="text-lg font-medium text-gray-800">Welcome Admin!</h2>
        <p className="text-sm text-gray-600 mt-1">Here's what's happening in your court today.</p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard 
          title="Cases Filed" 
          value="120" 
          trend="up"
          percentage={12.5}
          subtitle="This month"
          icon={
            <div className="p-2 bg-blue-100 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          }
        />
        <DashboardCard 
          title="Pending Hearings" 
          value="45" 
          trend="down"
          percentage={8.3}
          subtitle="Scheduled"
          icon={
            <div className="p-2 bg-amber-100 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          }
        />
        <DashboardCard 
          title="Notifications Sent" 
          value="300+" 
          trend="up"
          percentage={22.1}
          subtitle="This week"
          icon={
            <div className="p-2 bg-green-100 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
          }
        />
        <DashboardCard 
          title="Resolved Cases" 
          value="75" 
          trend="up"
          percentage={15.8}
          subtitle="This quarter"
          icon={
            <div className="p-2 bg-purple-100 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          }
        />
      </div>

      {/* Charts and Additional Data Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Case Status Chart */}
        <div className="lg:col-span-2 bg-white rounded-lg p-5 shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Case Distribution</h2>
          <div className="space-y-4">
            {caseStatusData.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">{item.status}</span>
                  <span className="text-sm font-medium text-gray-800">{item.count} cases</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className={`h-2.5 rounded-full ${item.color}`}
                    style={{ width: `${item.percent}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{item.percent}% of total cases</span>
                  <span>{Math.round((item.count / 270) * 100)}% target</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Hearings */}
        <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Upcoming Hearings</h2>
            <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
              {upcomingHearings.length} scheduled
            </span>
          </div>
          <div className="space-y-4">
            {upcomingHearings.map((hearing, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded border border-gray-200">
                <div className="flex justify-between items-start">
                  <h3 className="font-medium text-gray-800 text-sm">{hearing.case}</h3>
                  <span className={`text-xs px-2 py-1 rounded ${
                    hearing.date === 'Today' ? 'bg-red-100 text-red-800' :
                    hearing.date === 'Tomorrow' ? 'bg-amber-100 text-amber-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {hearing.date}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mt-1">{hearing.time}</p>
                <p className="text-xs text-gray-500 mt-1">Before {hearing.judge}</p>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 text-sm font-medium text-[#771d1d] bg-gray-100 hover:bg-gray-200 rounded transition-colors">
            View All Hearings
          </button>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gray-50 rounded border border-gray-200">
            <div className="flex items-center mb-2">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="font-medium text-gray-800">New Case Filed</h3>
            </div>
            <p className="text-sm text-gray-600">Case #2456 was filed by Johnson & Associates</p>
            <p className="text-xs text-gray-500 mt-2">2 hours ago</p>
          </div>
          
          <div className="p-4 bg-gray-50 rounded border border-gray-200">
            <div className="flex items-center mb-2">
              <div className="p-2 bg-amber-100 text-amber-600 rounded-lg mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="font-medium text-gray-800">Hearing Updated</h3>
            </div>
            <p className="text-sm text-gray-600">Hearing for Case #2389 rescheduled to Dec 20</p>
            <p className="text-xs text-gray-500 mt-2">5 hours ago</p>
          </div>
          
          <div className="p-4 bg-gray-50 rounded border border-gray-200">
            <div className="flex items-center mb-2">
              <div className="p-2 bg-green-100 text-green-600 rounded-lg mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 01118 0z" />
                </svg>
              </div>
              <h3 className="font-medium text-gray-800">Case Resolved</h3>
            </div>
            <p className="text-sm text-gray-600">Case #2301 has been successfully resolved</p>
            <p className="text-xs text-gray-500 mt-2">Yesterday</p>
          </div>
        </div>
      </div>
    </div>
  );
}
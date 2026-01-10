import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";

const CreatorDashboard = () => {

  const navigate = useNavigate();

  // Mock Data
  const [stats] = useState({
    totalRaised: "$14,500",
    activeCampaigns: "3",
    totalBackers: "128",
    successRate: "85%"
  });

  const [projects] = useState([
    { id: 1, title: "Eco-Friendly Water Bottle", goal: 5000, raised: 4200 },
    { id: 2, title: "Smart Garden Assistant", goal: 10000, raised: 7500 },
    { id: 3, title: "Minimalist Travel Backpack", goal: 3000, raised: 3000 },
  ]);

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* 1. Side Navbar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col p-6">
        <div className="text-2xl font-bold text-blue-600 mb-10 text-center tracking-tight">
          VAULTRA
        </div>
        <nav className="flex flex-col space-y-2">
          <div className="flex items-center p-3 bg-blue-50 text-blue-700 rounded-lg cursor-pointer font-medium">
            <span className="mr-3">📊</span> Dashboard
          </div>
          <div
            onClick={() => navigate("/creator/campaigns")}
            className="flex items-center p-3 text-gray-600 hover:bg-gray-100 rounded-lg cursor-pointer"
          >
            <span className="mr-3">🚀</span> My Campaigns
          </div>

          <div className="flex items-center p-3 text-gray-600 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors">
            <span className="mr-3">💳</span> Transactions
          </div>
          <div className="flex items-center p-3 text-gray-600 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors">
            <span className="mr-3">⚙️</span> Settings
          </div>
        </nav>
      </aside>

      {/* 2. Main Content Area */}
      <main className="flex-1 p-10">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Welcome Back, Creator!</h2>
            <p className="text-gray-500">Here is what's happening with your projects today.</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold shadow-sm transition-all" onClick={() => navigate("/creator/dashboard/create")}
>
            + New Campaign
          </button>
        </header>

        {/* 3. Four Stat Blocks */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard label="Total Funds Raised" value={stats.totalRaised} color="border-green-500" />
          <StatCard label="Active Campaigns" value={stats.activeCampaigns} color="border-blue-500" />
          <StatCard label="Total Backers" value={stats.totalBackers} color="border-amber-500" />
          <StatCard label="Success Rate" value={stats.successRate} color="border-purple-500" />
        </section>

        {/* 4. Campaigns Table */}
        <section className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-bold text-gray-800">Active Campaigns</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-semibold">
                <tr>
                  <th className="px-6 py-4">Project Title</th>
                  <th className="px-6 py-4">Goal Amount</th>
                  <th className="px-6 py-4">Current Raised</th>
                  <th className="px-6 py-4">Progress</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {projects.map((project) => (
                  <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-800">{project.title}</td>
                    <td className="px-6 py-4 text-gray-600">${project.goal.toLocaleString()}</td>
                    <td className="px-6 py-4 text-gray-600">${project.raised.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-500" 
                            style={{ width: `${Math.min((project.raised / project.goal) * 100, 100)}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-gray-500">
                          {Math.round((project.raised / project.goal) * 100)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

// Helper Component for Stat Cards
const StatCard = ({ label, value, color }) => (
  <div className={`bg-white p-6 rounded-xl border-l-4 ${color} shadow-sm border-t border-r border-b border-gray-100`}>
    <p className="text-sm text-gray-500 font-medium mb-1">{label}</p>
    <p className="text-2xl font-bold text-gray-800">{value}</p>
  </div>
);

export default CreatorDashboard;
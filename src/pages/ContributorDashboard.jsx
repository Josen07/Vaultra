import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ContributorNavbar from '../components/ContributorNavbar';

const ContributorDashboard = () => {
    const [campaigns, setCampaigns] = useState([]);
    const [filterStatus, setFilterStatus] = useState("ACTIVE"); // Default filter

    useEffect(() => {
        fetch('http://localhost:8080/api/campaigns')
            .then(res => res.json())
            .then(data => setCampaigns(data));
    }, []);

    // --- FILTER LOGIC ---
    // ACTIVE: totalRaised < targetAmount
    // COMPLETED: totalRaised >= targetAmount
    const filteredCampaigns = campaigns.filter((campaign) => {
        const isFinished = (campaign.totalRaised || 0) >= (campaign.targetAmount || 1);
        return filterStatus === "ACTIVE" ? !isFinished : isFinished;
    });

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* 1. Navbar Implementation */}
            <ContributorNavbar />

            {/* Hero Section */}
            <div className="bg-white border-b border-gray-200 py-12 mb-10">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                            Discover campaigns <span className="text-green-600">you love.</span>
                        </h1>
                        <p className="text-gray-500 mt-2 text-lg">Support causes that matter and make a real impact.</p>
                    </div>

                    {/* 2. Active/Completed Toggle Filter */}
                    <div className="flex bg-gray-100 p-1 rounded-xl shadow-inner w-fit">
                        <button 
                            onClick={() => setFilterStatus("ACTIVE")}
                            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                                filterStatus === "ACTIVE" ? "bg-white text-green-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
                            }`}
                        >
                            Active
                        </button>
                        <button 
                            onClick={() => setFilterStatus("COMPLETED")}
                            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
                                filterStatus === "COMPLETED" ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
                            }`}
                        >
                            Completed
                        </button>
                    </div>
                </div>
            </div>

            {/* Campaign Grid */}
            <div className="max-w-7xl mx-auto px-6">
                {filteredCampaigns.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredCampaigns.map((campaign) => (
                            <CampaignCard key={campaign.id} campaign={campaign} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
                        <p className="text-gray-400 font-medium text-xl">No {filterStatus.toLowerCase()} campaigns found.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

const CampaignCard = ({ campaign }) => {
    const raised = campaign.totalRaised || 0;
    const goal = campaign.targetAmount || 1;
    const percentage = Math.min(Math.floor((raised / goal) * 100), 100);

    return (
        <div className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
            {/* Image Container */}
            <div className="relative h-52 overflow-hidden">
                <img 
                    src={`http://localhost:8080/uploads/${campaign.imageUrl}`} 
                    alt={campaign.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-black text-gray-700 shadow-sm uppercase tracking-widest">
                    {campaign.category || 'Community'}
                </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-green-600 transition-colors">
                    {campaign.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-2 mb-6 leading-relaxed">
                    {campaign.description}
                </p>

                <div className="mt-auto">
                    {/* Progress Bar */}
                    <div className="w-full bg-gray-100 h-2 rounded-full mb-3">
                        <div 
                            className={`h-full rounded-full transition-all duration-1000 ${percentage >= 100 ? 'bg-blue-500' : 'bg-green-500'}`} 
                            style={{ width: `${percentage}%` }}
                        ></div>
                    </div>

                    {/* Stats */}
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex flex-col">
                            <span className="text-gray-900 font-black text-base">
                                ${raised.toLocaleString()}
                            </span>
                            <span className="text-gray-400 text-[10px] font-bold uppercase tracking-tighter">Raised</span>
                        </div>
                        <div className="flex flex-col text-right">
                            <span className="text-gray-900 font-black text-base">
                                {percentage}%
                            </span>
                            <span className="text-gray-400 text-[10px] font-bold uppercase tracking-tighter">Funded</span>
                        </div>
                    </div>

                    <Link 
                        to={`/campaign/${campaign.id}`}
                        className="block w-full text-center bg-gray-900 text-white font-bold py-3.5 rounded-xl hover:bg-green-600 transition-all active:scale-[0.98] shadow-md"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ContributorDashboard;
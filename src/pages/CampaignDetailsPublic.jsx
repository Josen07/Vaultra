import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const CampaignDetailsPublic = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [campaign, setCampaign] = useState(null);
  const [amount, setAmount] = useState(10); // Default donation amount

  useEffect(() => {
    // Fetching the campaign data from your Spring Boot backend
    fetch(`http://localhost:8080/api/campaigns/${id}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched Campaign:", data); // Debug to see field names
        setCampaign(data);
      })
      .catch(err => console.error("Fetch error:", err));
  }, [id]);

  // Navigate to your donation page with query parameters
  const handleContribute = () => {
    navigate(`/donate/${id}?amount=${amount}`);
  };

  if (!campaign) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
        <p className="ml-4 text-gray-600">Loading campaign details...</p>
      </div>
    );
  }

  // --- PROGRESS BAR LOGIC ---
  // Using 'targetAmount' as defined in your Campaign.java entity
  const raised = campaign.totalRaised || 0;
  const goal = campaign.targetAmount || 1; // Default to 1 to avoid division by zero
  const percentage = Math.floor((raised / goal) * 100);
  const displayPercentage = Math.min(percentage, 100); // Cap the visual bar at 100%

  return (
    <div className="p-10 max-w-4xl mx-auto bg-white shadow-sm rounded-2xl my-10">
      {/* Campaign Image */}
      <div className="relative">
        <img
          src={`http://localhost:8080/uploads/${campaign.imageUrl}`}
          alt={campaign.title}
          className="w-full h-96 object-cover rounded-xl shadow-md"
        />
        {percentage >= 100 && (
          <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-4 py-1 rounded-full font-bold text-sm shadow-lg">
            Goal Reached! 🎉
          </div>
        )}
      </div>

      <h1 className="text-4xl font-bold mt-6 text-gray-900">{campaign.title}</h1>
      
      {/* --- RE-EDITED STATUS BAR --- */}
      <div className="mt-8 bg-gray-50 p-6 rounded-xl border border-gray-100">
        <div className="flex justify-between items-end mb-3">
          <div>
            <span className="text-3xl font-extrabold text-green-600">
              ${raised.toLocaleString()}
            </span>
            <span className="text-gray-500 ml-2 font-medium">
              raised of ${goal.toLocaleString()}
            </span>
          </div>
          <div className="text-right">
            <span className="text-xl font-bold text-gray-700">{percentage}%</span>
          </div>
        </div>

        {/* The Progress Bar Container */}
        <div className="w-full bg-gray-200 rounded-full h-5 shadow-inner overflow-hidden border border-gray-100">
          {/* The Dynamic Green Bar */}
          <div 
            className="bg-green-500 h-full transition-all duration-1000 ease-out flex items-center justify-end pr-2 shadow-[0_0_15px_rgba(34,197,94,0.4)]" 
            style={{ width: `${displayPercentage}%` }}
          >
            {displayPercentage > 10 && (
              <span className="text-[10px] text-white font-bold uppercase tracking-tighter">
                {displayPercentage}%
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-8 border-t border-gray-100 pt-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">About this campaign</h2>
        <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">
          {campaign.description}
        </p>
      </div>

      {/* Donation Card */}
      <div className="mt-10 p-8 bg-green-50 rounded-2xl border-2 border-green-100 flex flex-col md:flex-row items-center gap-6">
        <div className="flex flex-col flex-1 w-full">
          <label className="text-sm font-bold text-green-800 mb-2 uppercase tracking-wide">
            Enter Donation Amount ($)
          </label>
          <div className="relative">
             <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">$</span>
             <input 
               type="number"
               min="1"
               value={amount}
               onChange={(e) => setAmount(e.target.value)}
               className="w-full p-4 pl-8 border-2 border-white rounded-xl focus:ring-4 focus:ring-green-200 focus:border-green-500 outline-none text-xl font-semibold shadow-sm transition-all"
             />
          </div>
        </div>
        
        <button
          onClick={handleContribute}
          className="w-full md:w-auto mt-auto bg-green-600 hover:bg-green-700 text-white px-12 py-5 rounded-xl font-black text-lg transition-all active:scale-95 shadow-xl shadow-green-200"
        >
          Contribute Now
        </button>
      </div>
    </div>
  );
};

export default CampaignDetailsPublic; 
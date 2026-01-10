import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const MyCampaigns = () => {

  const navigate = useNavigate();

  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:8080/api/creator/campaigns", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load campaigns");
        }
        return res.json();
      })
      .then((data) => {
        setCampaigns(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="p-10 text-gray-500">Loading campaigns...</p>;
  }

  if (error) {
    return <p className="p-10 text-red-500">{error}</p>;
  }

  if (campaigns.length === 0) {
    return <p className="p-10 text-gray-500">No campaigns created yet.</p>;
  }

  return (
    <div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {campaigns.map((campaign) => {

        const raised = campaign.currentAmount || 0;
        const target = campaign.targetAmount || 1;
        const progress = Math.min(
          Math.round((raised / target) * 100),
          100
        );

        return (
          <div
            key={campaign.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300"
          >
            {/* Image */}
            <div className="h-44 bg-gray-100 flex items-center justify-center">
              {campaign.imageUrl ? (
                <img
                  src={`http://localhost:8080/uploads/${campaign.imageUrl}`}
                  alt={campaign.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-gray-400 text-sm">No Image</span>
              )}
            </div>

            {/* Content */}
            <div className="p-5">
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                {campaign.title}
              </h2>

              <p className="text-sm text-gray-600 mb-5 line-clamp-3">
                {campaign.description}
              </p>

              {/* Progress */}
              <div className="mb-5">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-gray-500">Progress</span>
                  <span className="text-xs text-gray-500">
                    {progress}%
                  </span>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>

              <button 
                onClick={() => navigate(`/creator/campaign/${campaign.id}`)}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 active:scale-95 transition-transform duration-150">
                View Details
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MyCampaigns;

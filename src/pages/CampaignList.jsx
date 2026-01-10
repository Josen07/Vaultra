import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CampaignList = () => {
  const [campaigns, setCampaigns] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/api/campaigns")
      .then(res => res.json())
      .then(data => setCampaigns(data));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">All Campaigns</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {campaigns.map(c => (
          <div key={c.id} className="bg-white rounded-xl shadow">
            <img
              src={`http://localhost:8080/uploads/${c.imageUrl}`}
              className="h-40 w-full object-cover"
            />

            <div className="p-4">
              <h2 className="font-bold">{c.title}</h2>
              <p className="text-sm text-gray-600">{c.description}</p>

              

              <button
                 onClick={() => navigate("/login")}
                className="mt-4 w-full bg-blue-600 text-white py-2 rounded"
              >
                View Campaign
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CampaignList;

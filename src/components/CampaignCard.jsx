import { useNavigate } from "react-router-dom";

const CampaignCard = ({ campaign }) => {
  const navigate = useNavigate();

  const progress =
    (campaign.amountRaised / campaign.goalAmount) * 100;

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
      <img
        src={campaign.imageUrl}
        alt={campaign.title}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="font-bold text-lg mb-1">
          {campaign.title}
        </h2>

        <p className="text-gray-600 text-sm line-clamp-2">
          {campaign.description}
        </p>

        {/* Amount Info */}
        <div className="mt-4 text-sm text-gray-700">
          ₹{campaign.amountRaised} raised of ₹{campaign.goalAmount}
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 h-2 rounded-full mt-2">
          <div
            className="bg-blue-600 h-2 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate(`/campaign/${campaign.id}`)}

          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          View Campaign
        </button>
      </div>
    </div>
  );
};

export default CampaignCard;

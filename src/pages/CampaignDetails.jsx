import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const CampaignDetails = () => {
  const { id } = useParams();
  const token = localStorage.getItem("token");

  const [campaign, setCampaign] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    fetch(`http://localhost:8080/api/creator/campaigns/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(setCampaign);

    fetch(`http://localhost:8080/api/creator/campaigns/${id}/comments`)
      .then(res => res.json())
      .then(setComments);
  }, [id]);

  const postComment = async () => {
    await fetch(`http://localhost:8080/api/creator/campaigns/${id}/comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(commentText)
    });
    setCommentText("");
  };

  if (!campaign) return <p>Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto p-8">
      
      {/* Campaign Info */}
      <img src={`http://localhost:8080/uploads/${campaign.imageUrl}`} className="rounded-xl w-full h-96 object-cover" />
      <h1 className="text-3xl font-bold mt-6">{campaign.title}</h1>
      <p className="text-gray-600 mt-2">{campaign.description}</p>

      {/* Creator Info */}
      <div className="mt-4 text-sm text-gray-500">
        Created by <span className="font-semibold">{campaign.creator.name}</span> · {campaign.creator.email}
      </div>

      {/* Full Description */}
      <p className="mt-6">{campaign.additionalDescription}</p>

      {/* Comments */}
      <div className="mt-10">
        <h2 className="text-xl font-bold mb-4">Comments</h2>

        <textarea
          value={commentText}
          onChange={e => setCommentText(e.target.value)}
          placeholder="Add a comment..."
          className="w-full border rounded-lg p-3"
        />

        <button onClick={postComment} className="mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg">
          Comment
        </button>

        <div className="mt-6 space-y-4">
          {comments.map(c => (
            <div key={c.id} className="border rounded-lg p-4">
              <p className="font-semibold">{c.user.name}</p>
              <p>{c.content}</p>

              {/* Replies */}
              <div className="ml-6 mt-3 space-y-2">
                {c.replies.map(r => (
                  <div key={r.id} className="text-sm bg-gray-50 p-2 rounded">
                    <b>{r.user.name}</b>: {r.content}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default CampaignDetails;

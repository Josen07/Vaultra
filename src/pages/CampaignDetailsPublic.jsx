import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

const CampaignDetailsPublic = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    // States
    const [campaign, setCampaign] = useState(null);
    const [amount, setAmount] = useState(10);
    const [loading, setLoading] = useState(true);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState("");

    useEffect(() => {
        // 1. Fetch Campaign Details
        fetch(`http://localhost:8080/api/campaigns/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setCampaign(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Fetch Campaign error:", err);
                setLoading(false);
            });

        // 2. Fetch Initial Comments
        fetch(`http://localhost:8080/api/comments/${id}`)
            .then(res => res.json())
            .then(data => setComments(data))
            .catch(err => console.error("Fetch Comments error:", err));

        // 3. Setup WebSocket for Real-time Updates
        const socket = new SockJS('http://localhost:8080/ws-comments');
        const client = new Client({
            webSocketFactory: () => socket,
            onConnect: () => {
                console.log("Connected to WebSocket");
                client.subscribe(`/topic/campaign/${id}`, (message) => {
                    const receivedComment = JSON.parse(message.body);
                    // Add new comment to the top of the list instantly
                    setComments(prev => [receivedComment, ...prev]);
                });
            },
        });

        client.activate();
        return () => client.deactivate(); // Cleanup on unmount
    }, [id]);

    const submitComment = async () => {
        if (!newComment.trim()) return;
        
        try {
            await fetch(`http://localhost:8080/api/comments/${id}`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem("token")}`
                },
                body: JSON.stringify({ content: newComment })
            });
            setNewComment(""); // Clear input after successful post
        } catch (err) {
            console.error("Error posting comment:", err);
        }
    };

    const handleContribute = () => {
        navigate(`/donate/${id}?amount=${amount}`);
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            </div>
        );
    }

    if (!campaign) return <div className="text-center py-20 font-bold">Campaign not found.</div>;

    const raised = campaign.totalRaised || 0;
    const goal = campaign.targetAmount || 1;
    const percentage = Math.floor((raised / goal) * 100);
    const displayPercentage = Math.min(percentage, 100);

    return (
        <div className="bg-white min-h-screen">
            <div className="max-w-6xl mx-auto px-6 py-10">
                <h1 className="text-4xl font-black text-gray-900 mb-8 leading-tight">{campaign.title}</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* LEFT COLUMN */}
                    <div className="lg:col-span-2">
                        <div className="relative group">
                            <img
                                src={`http://localhost:8080/uploads/${campaign.imageUrl}`}
                                alt={campaign.title}
                                className="w-full h-[450px] object-cover rounded-[2rem] shadow-xl"
                            />
                            {percentage >= 100 && (
                                <div className="absolute top-6 left-6 bg-yellow-400 text-yellow-900 px-6 py-2 rounded-full font-black text-sm shadow-lg">
                                    Goal Reached! 🎉
                                </div>
                            )}
                        </div>

                        {/* ORGANIZER SECTION */}
                        <div className="flex items-center gap-5 py-8 border-b border-gray-100 mt-4">
                            <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center text-xl font-black text-gray-500 shadow-inner">
                                {campaign.organizerName?.charAt(0) || "C"}
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <p className="font-black text-gray-900 text-lg">{campaign.organizerName || "Organizer Name"}</p>
                                    <span className="bg-gray-100 text-[10px] font-black uppercase px-2 py-0.5 rounded tracking-widest text-gray-500">Organizer</span>
                                </div>
                                <button className="mt-2 text-sm font-bold border-2 border-gray-200 px-5 py-1.5 rounded-full hover:bg-gray-50 transition-all">
                                    Contact
                                </button>
                            </div>
                        </div>

                        {/* DESCRIPTION */}
                        <div className="py-10 border-b border-gray-100">
                            <h2 className="text-xl font-black text-gray-900 mb-6 uppercase tracking-tight">About this campaign</h2>
                            <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-line font-medium">
                                {campaign.description}
                            </p>
                        </div>

                        {/* REAL-TIME COMMENTS SECTION */}
                        <div className="py-10">
                            <h2 className="text-2xl font-black text-gray-900 mb-8">
                                Words of support <span className="text-gray-300 ml-2">({comments.length})</span>
                            </h2>

                            {/* Comment Input Box */}
                            <div className="mb-10 bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                                <textarea 
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    placeholder="Write a message of support..."
                                    className="w-full p-5 rounded-2xl border-none outline-none focus:ring-2 focus:ring-green-400 text-gray-700 font-medium h-28 mb-4 shadow-inner"
                                />
                                <button 
                                    onClick={submitComment}
                                    className="bg-gray-900 text-white px-8 py-3 rounded-full font-black text-sm hover:bg-black transition-all active:scale-95 shadow-lg"
                                >
                                    Post Comment
                                </button>
                            </div>

                            {/* Comments List */}
                            <div className="space-y-10">
                                {comments.length > 0 ? comments.map((comment) => (
                                    <div key={comment.id} className="flex gap-5 animate-in fade-in slide-in-from-top-4 duration-500">
                                        <div className="w-12 h-12 bg-green-50 rounded-full flex-shrink-0 flex items-center justify-center font-black text-green-600 border border-green-100 shadow-sm">
                                            {comment.user?.userName?.charAt(0) || "U"}
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-black text-gray-900 text-lg">{comment.user?.userName || "Anonymous Supporter"}</p>
                                            <div className="flex items-center gap-2 text-sm text-gray-400 font-bold mb-3 uppercase tracking-tighter">
                                                <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
                                            </div>
                                            <p className="text-gray-600 leading-relaxed font-medium bg-gray-50/50 p-5 rounded-3xl border border-gray-100">
                                                {comment.content}
                                            </p>
                                        </div>
                                    </div>
                                )) : (
                                    <p className="text-gray-400 font-bold italic">No words of support yet. Be the first!</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: STICKY SIDEBAR */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-10 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
                            <div className="mb-6">
                                <div className="flex items-baseline gap-1">
                                    <span className="text-3xl font-black text-gray-900">${raised.toLocaleString()}</span>
                                    <span className="text-gray-400 font-bold text-sm lowercase">raised</span>
                                </div>
                                <p className="text-gray-500 font-bold text-sm mt-1 uppercase tracking-widest">of ${goal.toLocaleString()} goal</p>
                            </div>

                            <div className="w-full bg-gray-100 rounded-full h-3 mb-8 overflow-hidden">
                                <div className="bg-green-500 h-full rounded-full transition-all duration-1000" style={{ width: `${displayPercentage}%` }}></div>
                            </div>

                            <div className="space-y-4">
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-black text-xl">$</span>
                                    <input 
                                        type="number"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        className="w-full p-4 pl-10 border-2 border-gray-100 rounded-2xl bg-gray-50 focus:bg-white focus:border-green-500 outline-none text-xl font-black transition-all"
                                    />
                                </div>
                                <button onClick={handleContribute} className="w-full bg-[#bfff00] hover:bg-[#a6e600] text-black font-black py-5 rounded-2xl text-xl shadow-xl shadow-green-100 transition-all active:scale-95">
                                    Donate now
                                </button>
                                <button className="w-full border-2 border-gray-100 text-gray-800 font-black py-4 rounded-2xl text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                                    Share
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CampaignDetailsPublic;
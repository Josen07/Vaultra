import React, { useEffect, useState } from 'react';
import { jwtDecode } from "jwt-decode";
import ContributorNavbar from '../components/ContributorNavbar';

const MyDonations = () => {
    const [donations, setDonations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            setError("Session expired. Please log in again.");
            setLoading(false);
            return;
        }

        try {
            // 1. Decode the token to get the actual userId we added in Java
            const decoded = jwtDecode(token);
            const userId = decoded.userId; 
            console.log("Current User Role (from Token):", decoded.role);
        console.log("Current User ID:", decoded.userId);

            if (!userId) {
                throw new Error("User ID not found in token.");
            }

            // 2. Fetch donations using the userId from the TOKEN
            fetch(`http://localhost:8080/api/transactions/user/${userId}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            })
            .then(res => {
                if (res.status === 403) throw new Error("You don't have permission to view this.");
                if (!res.ok) throw new Error("Could not fetch your donation history.");
                return res.json();
            })
            .then(data => {
                setDonations(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Fetch Error:", err);
                setError(err.message);
                setLoading(false);
            });

        } catch (err) {
            console.error("Token Error:", err);
            setError("Authentication failed. Please log in again.");
            setLoading(false);
        }
    }, []);

    const handleDownloadReceipt = (donationId) => {
        alert(`Generating receipt for Transaction #${donationId}...`);
    };

    const toggleVisibility = (id) => {
        setDonations(prev => prev.map(d => 
            d.id === id ? { ...d, isAnonymous: !d.isAnonymous } : d
        ));
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* This will now render correctly if you added the role check inside the component */}
            <ContributorNavbar />

            <div className="max-w-6xl mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">My Donations</h1>
                        <p className="text-gray-500 font-medium">Manage your contributions and track your impact.</p>
                    </div>
                    <div className="bg-green-100 px-4 py-2 rounded-2xl flex items-center gap-2">
                        <span className="text-green-700 font-bold text-sm">Total Given:</span>
                        <span className="text-green-800 font-black">
                            ${donations.reduce((acc, d) => acc + (d.amount || 0), 0).toLocaleString()}
                        </span>
                    </div>
                </div>

                {loading ? (
                    <div className="animate-pulse space-y-4">
                        {[1, 2, 3].map(i => <div key={i} className="h-24 bg-gray-200 rounded-2xl w-full"></div>)}
                    </div>
                ) : error ? (
                    <div className="bg-red-50 border border-red-100 p-6 rounded-2xl text-red-600 font-bold text-center">
                        {error}
                    </div>
                ) : donations.length > 0 ? (
                    <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-50/50 border-b border-gray-100">
                                        <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-gray-400">Campaign</th>
                                        <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-gray-400">Date</th>
                                        <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-gray-400">Amount</th>
                                        <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-gray-400">Visibility</th>
                                        <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-gray-400 text-right">Receipt</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {donations.map((donation) => (
                                        <tr key={donation.id} className="hover:bg-gray-50/80 transition-all group">
                                            <td className="px-8 py-6">
                                                <p className="font-bold text-gray-900 group-hover:text-green-600">
                                                    {donation.campaign?.title || "Campaign Support"}
                                                </p>
                                                <p className="text-[10px] text-gray-400 font-bold uppercase">ID: #{donation.id}</p>
                                            </td>
                                            <td className="px-8 py-6 text-gray-500 text-sm font-semibold">
                                                {new Date(donation.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className="text-green-600 font-black text-lg">
                                                    ${donation.amount.toLocaleString()}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <button 
                                                    onClick={() => toggleVisibility(donation.id)}
                                                    className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase transition-all ${
                                                        donation.isAnonymous ? "bg-gray-100 text-gray-500" : "bg-blue-50 text-blue-600"
                                                    }`}
                                                >
                                                    {donation.isAnonymous ? "Anonymous" : "Public"}
                                                </button>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <button onClick={() => handleDownloadReceipt(donation.id)} className="text-gray-300 hover:text-green-600">
                                                    <svg className="w-7 h-7 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                                                    </svg>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-gray-100">
                        <div className="text-5xl mb-4">🌱</div>
                        <p className="text-gray-400 font-bold text-xl">You haven't made any impact yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyDonations;
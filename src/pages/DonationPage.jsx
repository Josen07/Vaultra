import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom'; // Added this
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import StripeForm from '../components/StripeForm';

// Use your actual public key
const stripePromise = loadStripe('pk_test_51SnMCW17vucKnxcA2YpXgogXRxLPcMj2v0nd2nJeRFz1gnvDTj6aNSvBRrwcAcGGlJ4hCwDSCnhMrJrsmMQ8rfJ8002KVUu2ii');

export default function DonationPage() {
    // 1. Get the campaignId from the URL path (/donate/:campaignId)
    const { campaignId } = useParams(); 
    
    // 2. Get the amount from the URL query string (?amount=10)
    const [searchParams] = useSearchParams();
    const amount = searchParams.get("amount") || "10";

    const [provider, setProvider] = useState("stripe");
    const [clientSecret, setClientSecret] = useState("");

    useEffect(() => {
        // 3. GUARD: Only fetch if we have a valid campaignId
        if (provider === 'stripe' && campaignId && campaignId !== 'undefined') {
            
            // 4. PORT: Ensure we point to the Java backend on 8080
            fetch(`http://localhost:8080/api/donate/stripe/${campaignId}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount: parseFloat(amount) })
            })
            .then(res => {
                if (!res.ok) throw new Error("Backend response error");
                return res.json();
            })
            .then(data => setClientSecret(data.clientSecret))
            .catch(err => console.error("Stripe Init Error:", err));
        }
    }, [provider, campaignId, amount]);

    return (
        <div className="max-w-xl mx-auto my-10 p-8 bg-white rounded-2xl shadow-2xl border border-gray-100">
            <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">Complete Your Donation</h1>
            
            {/* Gateway Selector Tabs */}
            <div className="flex p-1 bg-gray-100 rounded-xl mb-8">
                <button 
                    onClick={() => setProvider("stripe")} 
                    className={`flex-1 py-3 text-sm font-semibold rounded-lg transition-all ${provider === 'stripe' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    Credit Card (Stripe)
                </button>
                <button 
                    onClick={() => setProvider("paypal")} 
                    className={`flex-1 py-3 text-sm font-semibold rounded-lg transition-all ${provider === 'paypal' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    PayPal
                </button>
            </div>

            <div className="min-h-75">
                {provider === 'stripe' ? (
                    clientSecret ? (
                        <Elements stripe={stripePromise} options={{ clientSecret }}>
                            <StripeForm amount={amount} />
                        </Elements>
                    ) : (
                        <div className="flex flex-col justify-center items-center h-40 space-y-4">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                            <p className="text-gray-500">Initializing Secure Checkout...</p>
                        </div>
                    )
                ) : (
                    <div className="animate-fade-in">
                        <PayPalScriptProvider options={{ "client-id": "your_paypal_client_id" }}>
                            <p className="text-center text-gray-600 mb-4">Total: <strong>${amount}</strong></p>
                            <PayPalButtons 
                                style={{ layout: "vertical", shape: "rect" }}
                                createOrder={(data, actions) => {
                                    // Also added full URL here
                                    return fetch(`http://localhost:8080/api/donate/paypal/${campaignId}`, {
                                        method: "POST",
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({ amount: parseFloat(amount) })
                                    })
                                    .then(res => res.json())
                                    .then(order => order.id);
                                }}
                                onApprove={(data, actions) => {
                                    alert("Donation successful! Thank you.");
                                }}
                            />
                        </PayPalScriptProvider>
                    </div>
                )}
            </div>
        </div>
    );
}
import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

export default function DonationSuccess() {
    const [searchParams] = useSearchParams();
    const paymentIntentId = searchParams.get("payment_intent");
    const status = searchParams.get("redirect_status");

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl text-center">
                {status === 'succeeded' ? (
                    <>
                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                            </svg>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Thank You!</h1>
                        <p className="text-gray-600 mb-6">
                            Your donation was successful. Your support makes a huge difference for this campaign.
                        </p>
                        <div className="text-xs text-gray-400 bg-gray-50 p-3 rounded-lg mb-8">
                            Transaction ID: {paymentIntentId}
                        </div>
                    </>
                ) : (
                    <h1 className="text-xl font-bold text-orange-500">Processing Payment...</h1>
                )}

                <Link 
                    to="/" 
                    className="inline-block w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-all"
                >
                    Return to Home
                </Link>
            </div>
        </div>
    );
}
'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import QRScanner from '@/components/QRScanner';
import AnalyticsChart from '@/components/AnalyticsChart';
import Link from 'next/link';

export default function AdminDashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch fresh data for the chart
    axios.get('/api/events')
      .then(res => {
        setEvents(res.data.data);
        setLoading(false);
      })
      .catch(err => console.error("Failed to load analytics", err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
            <Link href="/" className="text-indigo-600 hover:underline">← Back to Home</Link>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Column: Analytics */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-[500px] flex flex-col">
            <h2 className="text-xl font-bold mb-6 text-gray-700">Ticket Sales Overview</h2>
            {loading ? (
                <div className="flex-grow flex items-center justify-center text-gray-400">Loading Chart...</div>
            ) : (
                <AnalyticsChart data={events} />
            )}
          </div>

          {/* Right Column: QR Scanner */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <div className="border-b pb-4 mb-4">
               <h2 className="text-xl font-bold text-gray-700">Ticket Scanner</h2>
               <p className="text-sm text-gray-500">Use device camera to verify student tickets</p>
             </div>
             <QRScanner />
          </div>

        </div>
      </div>
    </div>
  );
}
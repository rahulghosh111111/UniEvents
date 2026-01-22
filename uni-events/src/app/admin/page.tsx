'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import QRScanner from '@/components/QRScanner';
import AnalyticsChart from '@/components/AnalyticsChart';
import Link from 'next/link';

export default function AdminDashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Function to fetch data (extracted to reuse for the refresh button)
  const fetchData = () => {
    setLoading(true);
    axios.get('/api/events')
      .then(res => {
        setEvents(res.data.data);
        setLoading(false);
        setIsRefreshing(false);
      })
      .catch(err => {
        console.error("Failed to load analytics", err);
        setLoading(false);
        setIsRefreshing(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchData();
  };

  return (
    // Main Container with subtle gradient background
    <div className="min-h-screen bg-gray-50 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-gray-50 to-gray-50 p-8 font-sans transition-colors duration-500">
      <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-indigo-600 tracking-tight">
              Admin Dashboard
            </h1>
            <p className="text-gray-500 mt-1">Manage events and verify tickets</p>
          </div>

          <div className="flex items-center gap-4">
             {/* Styled Link Button with Slide Hover Effect */}
            <Link 
              href="/" 
              className="group relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden font-medium text-indigo-600 transition duration-300 ease-out border-2 border-indigo-600 rounded-full shadow-md hover:text-white"
            >
              <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-gray-700"></span>
              <span className="absolute inset-0 w-0 h-full transition-all duration-300 ease-out bg-indigo-600 group-hover:w-full opacity-100"></span>
              <span className="relative flex items-center gap-2 group-hover:translate-x-1 transition-transform duration-300">
                <span>←</span> Back to Home
              </span>
            </Link>
          </div>
        </div>
        
        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Column: Analytics */}
          <div className="group bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/20 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-500 hover:-translate-y-1 h-[500px] flex flex-col relative overflow-hidden">
            {/* Decorative gradient blob */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-indigo-50 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="flex justify-between items-start mb-6 z-10">
              <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Ticket Sales Overview</h2>
              
              {/* Refresh Button with Spin Animation */}
              <button 
                onClick={handleRefresh}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-indigo-600 transition-all duration-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                title="Refresh Data"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  strokeWidth={2} 
                  stroke="currentColor" 
                  className={`w-5 h-5 ${isRefreshing || loading ? 'animate-spin text-indigo-600' : ''}`}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.992 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                </svg>
              </button>
            </div>

            {loading ? (
               // Shimmer Loading Skeleton
              <div className="flex-grow flex flex-col items-center justify-center space-y-4 animate-pulse">
                <div className="h-48 w-full bg-gray-200 rounded-lg"></div>
                <div className="h-4 w-2/3 bg-gray-200 rounded"></div>
              </div>
            ) : (
              <div className="flex-grow w-full h-full relative z-10">
                <AnalyticsChart data={events} />
              </div>
            )}
          </div>

          {/* Right Column: QR Scanner */}
          <div className="group bg-gray-900 p-1 rounded-3xl shadow-xl transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/20 hover:-translate-y-1">
             <div className="bg-white rounded-[20px] p-6 h-full flex flex-col relative overflow-hidden">
               
               {/* Scanner Header */}
               <div className="border-b border-gray-100 pb-4 mb-6 flex items-center justify-between">
                 <div>
                   <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                     Ticket Scanner
                     <span className="flex h-3 w-3 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                     </span>
                   </h2>
                   <p className="text-sm text-gray-500 mt-1">Ready to scan student tickets</p>
                 </div>
                 <div className="bg-indigo-50 p-2 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-indigo-600">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
                    </svg>
                 </div>
               </div>

               {/* Scanner Container Area */}
               <div className="flex-grow rounded-2xl overflow-hidden border-2 border-dashed border-gray-300 bg-gray-50 flex items-center justify-center relative group-hover:border-indigo-400 transition-colors duration-300">
                  <QRScanner />
                  
                  {/* Overlay instructions that fade out when scanner is active (optional logic depending on your QR component) */}
                  <div className="absolute pointer-events-none text-center">
                    <p className="text-xs text-gray-400 font-medium">Position code in frame</p>
                  </div>
               </div>

               
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
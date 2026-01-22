'use client';

import { useState } from 'react';
import axios from 'axios';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const params = useParams();
  const eventId = params.id;
  const router = useRouter();

  const [form, setForm] = useState({ name: '', email: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      // Simulate a slight network delay to show off the animation (remove in production)
      await new Promise(resolve => setTimeout(resolve, 1000));

      await axios.post('/api/register', {
        eventId: eventId,
        studentName: form.name,
        studentEmail: form.email
      });

      setStatus('success');
      
      // Redirect after showing success message
      setTimeout(() => {
        router.push('/');
      }, 2000);

    } catch (error) {
      console.error(error);
      setStatus('error');
      setErrorMessage('Registration failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-gray-50 to-gray-50 p-6 font-sans">
      
      {/* Card Container with Entrance Animation */}
      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-white/50 p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] animate-in fade-in zoom-in-95 duration-500">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 mb-4 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v4.086c0 .705.273 1.389.75 1.918l5.817 6.17a2.25 2.25 0 001.643.606h8.865c.621 0 1.125-.504 1.125-1.125v-10.5c0-.621-.504-1.125-1.125-1.125h-15z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Secure Your Spot</h1>
          <p className="text-gray-500 text-sm mt-2">
            Registering for Event ID: <span className="font-mono text-indigo-500 bg-indigo-50 px-1 py-0.5 rounded">{eventId}</span>
          </p>
        </div>

        {/* Feedback Messages */}
        {status === 'success' && (
          <div className="mb-6 p-4 bg-green-50 border border-green-100 text-green-700 rounded-xl text-sm flex items-center gap-2 animate-in slide-in-from-top-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            <div>
              <span className="font-bold">Success!</span> Ticket sent to your email. Redirecting...
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-700 rounded-xl text-sm flex items-center gap-2 animate-in slide-in-from-top-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Name Field */}
          <div className="space-y-1 group">
            <label className="text-sm font-medium text-gray-700 ml-1">Full Name</label>
            <div className="relative transition-all duration-300 focus-within:-translate-y-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                  <path d="M10 8a3 3 0 100-6 3 3 0 000 6zM3.465 14.493a1.23 1.23 0 00.41 1.412A9.957 9.957 0 0010 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 00-13.074.003z" />
                </svg>
              </div>
              <input 
                type="text" 
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300"
                value={form.name} 
                onChange={e => setForm({...form, name: e.target.value})}
                required
                placeholder="John Doe"
              />
            </div>
          </div>

          {/* Email Field */}
          <div className="space-y-1 group">
            <label className="text-sm font-medium text-gray-700 ml-1">Email Address</label>
            <div className="relative transition-all duration-300 focus-within:-translate-y-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                  <path d="M3 4a2 2 0 00-2 2v1.161l8.441 4.221a1.25 1.25 0 001.118 0L19 7.162V6a2 2 0 00-2-2H3z" />
                  <path d="M19 8.839l-7.77 3.885a2.75 2.75 0 01-2.46 0L1 8.839V14a2 2 0 002 2h14a2 2 0 002-2V8.839z" />
                </svg>
              </div>
              <input 
                type="email" 
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300"
                value={form.email} 
                onChange={e => setForm({...form, email: e.target.value})}
                required
                placeholder="john@college.edu"
              />
            </div>
          </div>

          {/* Submit Button with Loading State */}
          <button 
            type="submit" 
            disabled={status === 'loading' || status === 'success'}
            className={`w-full py-3.5 rounded-xl font-bold shadow-lg shadow-indigo-500/20 transition-all duration-300 flex items-center justify-center gap-2
              ${status === 'loading' 
                ? 'bg-indigo-400 cursor-wait' 
                : status === 'success'
                  ? 'bg-green-500 shadow-green-500/20 cursor-default'
                  : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-0.5 hover:shadow-indigo-500/40 active:scale-[0.98]'
              } text-white`}
          >
            {status === 'loading' ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : status === 'success' ? (
              'Registered Successfully!'
            ) : (
              'Get Ticket'
            )}
          </button>
        </form>

        {/* Footer Link */}
        <div className="mt-8 text-center">
            <Link href="/" className="text-sm text-gray-400 hover:text-indigo-600 transition-colors duration-200">
                Cancel and return home
            </Link>
        </div>

      </div>
    </div>
  );
}
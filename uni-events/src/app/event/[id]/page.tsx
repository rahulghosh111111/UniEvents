'use client';

import { useState } from 'react';
import axios from 'axios';
import { useRouter, useParams } from 'next/navigation'; // <--- Import useParams

export default function RegisterPage() {
  // 1. Get the ID using the hook instead of props
  const params = useParams();
  const eventId = params.id; 

  const [form, setForm] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/register', {
        eventId: eventId, // <--- Use the variable we got from the hook
        studentName: form.name,
        studentEmail: form.email
      });
      alert('Registration successful! Check your email for the ticket.');
      router.push('/');
    } catch (error) {
      alert('Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-96">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Register for Event</h1>
        
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Full Name</label>
          <input 
            type="text" 
            className="w-full border p-2 rounded text-gray-900" 
            value={form.name} 
            onChange={e => setForm({...form, name: e.target.value})}
            required
            placeholder="John Doe"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 mb-2">Email Address</label>
          <input 
            type="email" 
            className="w-full border p-2 rounded text-gray-900" 
            value={form.email} 
            onChange={e => setForm({...form, email: e.target.value})}
            required
            placeholder="john@college.edu"
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 disabled:bg-indigo-300 font-medium transition-colors">
          {loading ? 'Processing...' : 'Get Ticket'}
        </button>
      </form>
    </div>
  );
}
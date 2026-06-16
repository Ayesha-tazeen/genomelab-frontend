 import React, { useState } from 'react';
import axios from 'axios';

export default function AppointmentBookingPage() {
  // Form state
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [testType, setTestType] = useState('');
  const [message, setMessage] = useState('');

  // Handles form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Get token from localStorage (adjust if you use sessionStorage)
      const token = localStorage.getItem('token');

      if (!token) {
        setMessage('Please login first.');
        return;
      }

      // Send POST request to your backend
      const res = await axios.post(
        'http://localhost:5000/api/bookings',
        { date, time, testType },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage('✅ Appointment booked successfully!');
      // Reset form
      setDate('');
      setTime('');
      setTestType('');

    } catch (err) {
      console.error(err);
      setMessage('❌ Something went wrong. Try again.');
    }
  };

  return (

  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-100 flex items-center justify-center px-4 py-10">
    <div className="w-full max-w-lg bg-white shadow-2xl rounded-3xl p-8 border border-gray-100">

      <div className="text-center mb-8">
        <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
          🧪
        </div>

        <h2 className="text-3xl font-bold text-gray-800">
          Book Appointment
        </h2>

        <p className="text-gray-500 mt-2">
          Schedule your laboratory test in a few clicks
        </p>
      </div>

      {message && (
        <div
          className={`mb-6 p-3 rounded-lg text-center font-medium ${
            message.includes("successfully")
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            📅 Select Date
          </label>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200 transition"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            ⏰ Select Time
          </label>

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200 transition"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            🧬 Test Type
          </label>

          <input
            type="text"
            value={testType}
            onChange={(e) => setTestType(e.target.value)}
            placeholder="Blood Test, CBC, Thyroid..."
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200 transition"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold py-3 rounded-xl hover:scale-[1.02] hover:shadow-lg transition duration-300"
        >
          Book Appointment
        </button>
      </form>
    </div>
  </div>
  );
}

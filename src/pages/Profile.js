import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

import BookingSection from "../component/BookingSection";

export default function Profile() {
  const [bookings, setBookings] = useState([]);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

 
  const fetchMyBookings = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await API.get("/bookings", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setBookings(res.data.bookings);
  } catch (err) {
    console.error(err);
    if (err.response && err.response.status === 401) {
      alert("Session expired. Please login again.");
      navigate("/login");
    }
  }
};

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);

    fetchMyBookings();
  }, []);





  const goToAdminDashboard = () => {
    navigate("/admin");
  };

  return (
    <>
      <Navbar />
      <div className="h-full mt-10 bg-gray-50 p-8">
        <h1 className="text-4xl  mt-10 text-blue-900  font-titleFont font-bold mb-2">My Profile</h1>
        {user && (
          <p className="text-lg mb-4">
            Welcome, <span className="font-semibold">{user.name}</span>!
          </p>
        )}

        {/* ADMIN DASHBOARD BUTTON */}
        {user?.role === "admin" && (
          <button
            onClick={goToAdminDashboard}
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition mb-6"
          >
            Go to Admin Dashboard
          </button>
        )}

        {/* APPOINTMENT BOOKING FORM FOR USER */}
        {user?.role === "user" && (
          <>
            <BookingSection/></>
        )}



        <h2 className="text-2xl font-bold text-blue-900 font-bodyFont mb-4">
          My Bookings:
        </h2>

        {bookings.length === 0 ? (
          <p>No bookings found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-300">
              <thead>
                <tr className="bg-blue-900 text-white">
                  <th className="px-4 py-2 border">Patient Name</th>
                  <th className="px-4 py-2 border">Age</th>
                  <th className="px-4 py-2 border">Gender</th>
                  <th className="px-4 py-2 border">Test Type</th>
                  <th className="px-4 py-2 border">Date</th>
                  <th className="px-4 py-2 border">Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking._id} className="hover:bg-gray-100">
                    <td className="px-4 py-2 border">{booking.patientName}</td>
                    <td className="px-4 py-2 border">{booking.age}</td>
                    <td className="px-4 py-2 border">{booking.gender}</td>
                    <td className="px-4 py-2 border">{booking.testType}</td>
                    <td className="px-4 py-2 border">
                      {new Date(booking.appointmentDate).toDateString()}
                    </td>
                    <td className="px-4 py-2 border">
                      {booking.status === "completed" ? (
                        <span className="text-green-600 font-semibold">✅ Completed</span>
                      ) : (
                        <span className="text-yellow-600 font-semibold">🕒 Pending</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="bg-red-500 mt-8 text-white px-4 py-2 rounded hover:bg-red-600 transition mb-6"
        >
          Logout
        </button>
      </div>


      <Footer />

    </>
  );
}

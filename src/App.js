import React from 'react';
import { Routes, Route } from 'react-router-dom';
import SignupPage from './pages/SignupPage';
import Home from './pages/Home';
import About from './pages/About';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import LoginPage from './pages/LoginPage';
import ScrollToTop from './component/ScrollToTop';
import ContactPage from './pages/ContactPage';


function App() {
  return (
    <>
    <ScrollToTop/>

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/profile" element={<Profile />} />
          {/* <Route path="/appointmentbooking" element={<AppointmentBookingPage/>}></Route> */}
          {/* Add more pages here */}
        </Routes>
      </main>

    </>
  );
}

export default App;

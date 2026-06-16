 // src/components/SignupForm.jsx
import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function SignupForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/signup", formData);
      alert("Signup successful! Please login.");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("Signup failed.");
    }
  };

  return (
    <>


       
    <div className="flex items-center justify-center  ">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-80">
        <h2 className="text-4xl font-titleFont md:text-4xl font-bold text-blue-900 mb-4">Sign Up</h2>
        <input name="name" type="text" placeholder="Name" onChange={handleChange} className="w-full mb-2 p-2 border rounded"/>
        <input name="email" type="email" placeholder="Email" onChange={handleChange} className="w-full mb-2 p-2 border rounded"/>
        <input name="phone" type="text" placeholder="Phone" onChange={handleChange} className="w-full mb-2 p-2 border rounded"/>
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full mb-4 p-2 border rounded"/>
        <button type="submit" className="w-full bg-blue-900 text-white p-2 rounded">Sign Up</button><span className="text-black">already have an account? <Link className="text-red-500" to="/login">login</Link></span>

      </form>
    </div>
     </>
  );
}

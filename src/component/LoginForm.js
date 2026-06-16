 // src/components/LoginForm.jsx
import React, { useState } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", formData);
      localStorage.setItem("token", res.data.token);
       localStorage.setItem("user", JSON.stringify(res.data.user));

      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/profile");
      }
    } catch (err) {
      console.error(err);
      alert("Login failed.");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-80">
        <h2 className="text-4xl font-titleFont md:text-4xl font-bold text-blue-900 mb-4">Log In</h2>
        <input name="email" type="email" placeholder="Email" onChange={handleChange} className="w-full mb-2 p-2 border rounded"/>
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full mb-4 p-2 border rounded"/>
        <button type="submit" className="w-full bg-blue-900 text-white p-2 rounded">Log In</button>
        <span className="mt-2">Don't have a account? <Link className="text-red-600" to="/signup">SignUp</Link></span>
      </form>
    </div>
  );
}

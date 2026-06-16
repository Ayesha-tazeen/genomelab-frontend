
// import React, { useEffect, useState } from "react";
// import API from "../services/api";
// import { useNavigate } from "react-router-dom";


// function BookingForm() {
//     const [bookings, setBookings] = useState([]);
//     const [user, setUser] = useState(null);
//     const [formData, setFormData] = useState({
//         patientName: "",
//         age: "",
//         gender: "",
//         testType: "",
//         appointmentDate: "",
//     });
//     const navigate = useNavigate();

//     const fetchMyBookings = async () => {
//         try {
//             const res = await API.get("/bookings");
//             setBookings(res.data.bookings);
//         } catch (err) {
//             console.error(err);
//             if (err.response && err.response.status === 401) {
//                 alert("Session expired. Please login again.");
//                 navigate("/login");
//             }
//         }
//     };

 

//     useEffect(() => {
//         const storedUser = JSON.parse(localStorage.getItem("user"));
//         setUser(storedUser);

//         fetchMyBookings();
//     }, []);

//     const handleBookingChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value });
//     };

//     const handleBookingSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             await API.post("/bookings", formData);
//             alert("Appointment booked successfully!");
//             setFormData({ patientName: "", age: "", gender: "", testType: "", appointmentDate: "" });
//             fetchMyBookings();
//         } catch (err) {
//             console.error(err);
//             alert("Failed to book appointment.");
//         }
//     };
//     return (
//         <>
//             <div className="mb-6 lg:w-[50%] md:w-[80%]">
//                 <h2 className="text-xl  md:text-4xl font-titleFont font-semibold text-blue-900 mb-4 ">Book an Appointment:</h2>
//                 <form
//                     onSubmit={handleBookingSubmit}
//                     className="space-y-4 text-white font-bodyFont bg-blue-900 rounded-lg p-8 border shadow"
//                 >
//                     <div>
//                         <label className="block mb-1">Patient Name:</label>
//                         <input
//                             type="text"
//                             name="patientName"
//                             placeholder="Full Name"
//                             value={formData.patientName}
//                             onChange={handleBookingChange}
//                             className="w-full p-2 rounded-md bg-blue-800 text-white placeholder-white border border-white focus:outline-none"
//                             required
//                         />
//                     </div>

//                     <div className="flex flex-row gap-5">
//                         <div>
//                             <label className="block mb-1">Age</label>
//                             <input type="number"
//                                 name="age"
//                                 placeholder="age "
//                                 value={formData.age}
//                                 onChange={handleBookingChange}
//                                 className="w-full p-2 rounded-md bg-blue-800 text-white placeholder-white border border-white focus:outline-none"
//                                 required
//                             ></input>
//                         </div>
//                         <div>
//                             <label className="block mb-1">Gender</label>
//                             <select
//                                 name="gender"
//                                 value={formData.gender}
//                                 onChange={handleBookingChange}
//                                 className="w-full p-2 rounded-md bg-blue-800 text-white placeholder-white border border-white focus:outline-none"
//                                 required
//                             >
//                                 <option className="text-white" value="">-- Select gender</option>
//                                 <option value="male">male</option>
//                                 <option value="female">female</option>
//                             </select>
//                         </div>
//                     </div>

//                     <div>
//                         <label className="block mb-1">Test Type:</label>
//                         <select
//                             name="testType"
//                             value={formData.testType}
//                             onChange={handleBookingChange}
//                             className="w-full p-2 rounded-md bg-blue-800 text-white placeholder-white border border-white focus:outline-none"
//                             required
//                         >
//                             <option value="">-- Select Test Type --</option>
//                             <option value="Complete Blood Count">Complete Blood Count</option>
//                             <option value="Blood Sugar Test">Blood Sugar Test</option>
//                             <option value="Liver Function Test">Liver Function Test</option>
//                             <option value="Thyroid Test">Thyroid Test</option>
//                             <option value="COVID-19 Test">COVID-19 Test</option>
//                         </select>
//                     </div>

//                     <div>
//                         <label className="block mb-1">Appointment Date:</label>
//                         <input
//                             type="date"
//                             name="appointmentDate"
//                             value={formData.appointmentDate}
//                             onChange={handleBookingChange}
//                             className="w-full p-2 rounded-md bg-blue-800 text-white placeholder-white border border-white focus:outline-none"
//                             min={new Date().toISOString().split("T")[0]} // ✅ min = today
//                             required
//                         />

//                     </div>
//                     <button
//                         type="submit"
//                         className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition"
//                     >
//                         Book Appointment
//                     </button>
//                 </form>
//             </div>
//         </>
//     )
// }

// export default BookingForm


import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function BookingForm() {
  const [bookings, setBookings] = useState([]);
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    patientName: "",
    age: "",
    gender: "",
    testType: "",
    appointmentDate: "",
  });

  const navigate = useNavigate();

  const fetchMyBookings = async () => {
    try {
      const res = await API.get("/bookings");
      setBookings(res.data.bookings);
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 401) {
        alert("Session expired. Please login again.");
        navigate("/login");
      }
    }
  };

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);

    fetchMyBookings();
  }, []);

  const handleBookingChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/bookings", formData);
      alert("Appointment booked successfully!");
      setFormData({
        patientName: "",
        age: "",
        gender: "",
        testType: "",
        appointmentDate: "",
      });
      fetchMyBookings();
    } catch (err) {
      console.error(err);
      alert("Failed to book appointment.");
    }
  };

  return (
    <form
      onSubmit={handleBookingSubmit}
      className="space-y-4 text-black font-bodyFont"
    >
      <div>
        <label className="block mb-1 text-blue-900 font-semibold">
          Patient Name:
        </label>
        <input
          type="text"
          name="patientName"
          placeholder="Full Name"
          value={formData.patientName}
          onChange={handleBookingChange}
          className="w-full p-3 rounded-md bg-white text-black border border-blue-600 focus:outline-none"
          required
        />
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <label className="block mb-1 text-blue-900 font-semibold">Age</label>
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleBookingChange}
            className="w-full p-3 rounded-md bg-white text-black border border-blue-600 focus:outline-none"
            required
          />
        </div>
        <div className="flex-1">
          <label className="block mb-1 text-blue-900 font-semibold">
            Gender
          </label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleBookingChange}
            className="w-full p-3 rounded-md bg-white text-black border border-blue-600 focus:outline-none"
            required
          >
            <option value="">-- Select gender --</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block mb-1 text-blue-900 font-semibold">
          Test Type:
        </label>
        <select
          name="testType"
          value={formData.testType}
          onChange={handleBookingChange}
          className="w-full p-3 rounded-md bg-white text-black border border-blue-600 focus:outline-none"
          required
        >
          <option value="">-- Select Test Type --</option>
          <option value="Complete Blood Count">Complete Blood Count</option>
          <option value="Blood Sugar Test">Blood Sugar Test</option>
          <option value="Liver Function Test">Liver Function Test</option>
          <option value="Thyroid Test">Thyroid Test</option>
          <option value="COVID-19 Test">COVID-19 Test</option>
        </select>
      </div>

      <div>
        <label className="block mb-1 text-blue-900 font-semibold">
          Appointment Date:
        </label>
        <input
          type="date"
          name="appointmentDate"
          value={formData.appointmentDate}
          onChange={handleBookingChange}
          className="w-full p-3 rounded-md bg-white text-black border border-blue-600 focus:outline-none"
          min={new Date().toISOString().split("T")[0]}
          required
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
      >
        Book Appointment
      </button>
    </form>
  );
}

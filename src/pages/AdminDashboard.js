// import React, { useEffect, useState } from "react";
// import API from "../services/api";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../component/Navbar";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import AdminGallery from "../component/AdminGallery";

// export default function AdminDashboard() {
//   const [bookings, setBookings] = useState([]);
//   const [messages, setMessages] = useState([]);
//   const [replyText, setReplyText] = useState({});
//   const navigate = useNavigate();

//   // Fetch all bookings
//   const fetchAllBookings = async () => {
//     try {
//       const res = await API.get("/bookings/all");
//       setBookings(res.data.bookings);
//     } catch (err) {
//       console.error(err);
//       if (err.response?.status === 403 || err.response?.status === 401) {
//         alert("Session expired or access denied.");
//         navigate("/login");
//       }
//     }
//   };

//   // Fetch contact messages
//   const fetchAllMessages = async () => {
//     try {
//       const res = await API.get("/contact/admin/messages");
//       setMessages(res.data.messages);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to fetch messages.");
//     }
//   };

//   useEffect(() => {
//     fetchAllBookings();
//     fetchAllMessages();
//   }, []);

//   // Handle reply form submit
//   const handleReplySubmit = async (e, messageId) => {
//     e.preventDefault();
//     try {
//       await API.post(`/contact/admin/messages/reply/${messageId}`, {
//         reply: replyText[messageId],
//       });
//       toast.success("Reply sent successfully!");

//       // update isReplied state locally
//       setMessages((prev) =>
//         prev.map((msg) =>
//           msg._id === messageId ? { ...msg, isReplied: true } : msg
//         )
//       );

//       setReplyText((prev) => ({ ...prev, [messageId]: "" }));
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to send reply.");
//     }
//   };

//   // ✅ Handle mark booking as completed
//   const handleMarkAsComplete = async (bookingId) => {
//     try {
//       await API.put(`/bookings/complete/${bookingId}`);
//       toast.success("Booking marked as completed!");

//       // update status locally
//       setBookings((prev) =>
//         prev.map((b) =>
//           b._id === bookingId ? { ...b, status: "completed" } : b
//         )
//       );
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to mark booking as completed.");
//     }
//   };

//   return (
//     <>
//       <Navbar />
//       <ToastContainer position="top-right" autoClose={2000} />

//       <div className="h-full mt-10 bg-gray-50 p-8">
//         <h1 className="md:text-4xl text-3xl mt-10 text-blue-900 font-titleFont font-bold mb-6">
//           Admin Dashboard
//         </h1>

//         {/* --- BOOKINGS SECTION --- */}
//         <h2 className="text-xl text-blue-900 font-bodyFont mb-4">
//           All Bookings:
//         </h2>
//         {bookings.length === 0 ? (
//           <p>No bookings found.</p>
//         ) : (
//           <div className="overflow-x-auto mb-10">
//             <table className="min-w-full bg-white shadow border rounded">
//               <thead>
//                 <tr className="bg-blue-900 text-white text-left">
//                   <th className="p-2 border">Patient</th>
//                   <th className="p-2 border">Test Type</th>
//                   <th className="p-2 border">Date</th>
//                   <th className="p-2 border">User Name</th>
//                   <th className="p-2 border">User Email</th>
//                   <th className="p-2 border">Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {bookings.map((booking) => (
//                   <tr key={booking._id} className="hover:bg-gray-100">
//                     <td className="p-2 border">{booking.patientName}</td>
//                     <td className="p-2 border">{booking.testType}</td>
//                     <td className="p-2 border">
//                       {new Date(booking.appointmentDate).toDateString()}
//                     </td>
//                     <td className="p-2 border">{booking.user?.name}</td>
//                     <td className="p-2 border">{booking.user?.email}</td>
//                     <td className="p-2 border">
//                       {booking.status === "completed" ? (
//                         <span className="text-green-600 font-semibold">
//                           Completed ✅
//                         </span>
//                       ) : (
//                         <button
//                           onClick={() => handleMarkAsComplete(booking._id)}
//                           className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
//                         >
//                           Mark as Completed
//                         </button>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}

//         {/* --- MESSAGES SECTION --- */}
//         <h2 className="text-xl mb-4">Contact Messages:</h2>
//         {messages.length === 0 ? (
//           <p>No messages found.</p>
//         ) : (
//           <div className="space-y-6">
//             {messages.map((msg) => (
//               <div
//                 key={msg._id}
//                 className="border p-4 rounded shadow bg-white"
//               >
//                 <p>
//                   <strong>Name:</strong> {msg.name}
//                 </p>
//                 <p>
//                   <strong>Email:</strong> {msg.email}
//                 </p>
//                 <p>
//                   <strong>Message:</strong> {msg.message}
//                 </p>
//                 <p>
//                   <strong>Replied:</strong>{" "}
//                   {msg.isReplied ? "✅ Yes" : "❌ No"}
//                 </p>

//                 {!msg.isReplied && (
//                   <form
//                     className="mt-4 space-y-2"
//                     onSubmit={(e) => handleReplySubmit(e, msg._id)}
//                   >
//                     <textarea
//                       rows="3"
//                       placeholder="Type your reply..."
//                       className="w-full border p-2 rounded"
//                       value={replyText[msg._id] || ""}
//                       onChange={(e) =>
//                         setReplyText({
//                           ...replyText,
//                           [msg._id]: e.target.value,
//                         })
//                       }
//                       required
//                     ></textarea>
//                     <button
//                       type="submit"
//                       className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
//                     >
//                       Send Reply
//                     </button>
//                   </form>
//                 )}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>



//       <div>
//         <AdminGallery/>
//       </div>
//     </>
//   );
// }


import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import Navbar from "../component/Navbar";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdminGallery from "../component/AdminGallery";

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [messages, setMessages] = useState([]);
  const [replyText, setReplyText] = useState({});
  const navigate = useNavigate();
  const [replyOpen, setReplyOpen] = useState({});



  // ✅ Fetch all bookings
const fetchAllBookings = async () => {
  try {
    const res = await API.get("/bookings/all");
    setBookings(res.data.bookings);
  } catch (err) {
    console.error(err);
    if (err.response?.status === 403 || err.response?.status === 401) {
      alert("Session expired or access denied.");
      navigate("/login");
    }
  }
};

// ✅ Fetch contact messages
const fetchAllMessages = async () => {
  try {
    const res = await API.get("/contact/admin/messages");
    setMessages(res.data.messages);
  } catch (err) {
    console.error(err);
    toast.error("Failed to fetch messages.", { autoClose: 2000 });
  }
};

// ✅ useEffect
useEffect(() => {
  fetchAllBookings();
  fetchAllMessages();
}, []);

// ✅ Mark booking as complete
const handleMarkAsComplete = async (bookingId) => {
  try {
    await API.put(`/bookings/complete/${bookingId}`);
    toast.success("Booking marked as completed!", { autoClose: 2000 });

    setBookings((prev) =>
      prev.map((b) =>
        b._id === bookingId ? { ...b, status: "completed" } : b
      )
    );
  } catch (err) {
    console.error(err);
    toast.error("Failed to mark booking as completed.", { autoClose: 2000 });
  }
};

// ✅ Delete booking
const handleDeleteBooking = async (bookingId) => {
  try {
    await API.delete(`/bookings/${bookingId}`);
    toast.success("Booking deleted successfully!", { autoClose: 2000 });

    setBookings((prev) => prev.filter((b) => b._id !== bookingId));
  } catch (err) {
    console.error(err);
    toast.error("Failed to delete booking.", { autoClose: 2000 });
  }
};

// ✅ Submit reply
const handleReplySubmit = async (e, messageId) => {
  e.preventDefault();
  try {
    await API.post(`/contact/admin/messages/reply/${messageId}`, {
      reply: replyText[messageId],
    });

    toast.success("Reply sent successfully!", { autoClose: 2000 });

    setMessages((prev) =>
      prev.map((msg) =>
        msg._id === messageId ? { ...msg, isReplied: true } : msg
      )
    );
    setReplyText((prev) => ({ ...prev, [messageId]: "" }));
  } catch (err) {
    console.error(err);
    toast.error("Failed to send reply.", { autoClose: 2000 });
  }
};

// ✅ Delete message
const handleDeleteMessage = async (messageId) => {
  try {
    await API.delete(`/contact/admin/messages/${messageId}`);
    toast.success("Message deleted!", { autoClose: 2000 });

    setMessages((prev) => prev.filter((msg) => msg._id !== messageId));
  } catch (err) {
    console.error(err);
    toast.error("Failed to delete message.", { autoClose: 2000 });
  }
};


  return (
    <>
      <Navbar />
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="h-full mt-10 bg-gray-50 p-8">
        <h1 className="md:text-4xl text-3xl mt-10 text-blue-900 font-titleFont font-bold mb-6">
          Admin Dashboard
        </h1>

        {/* BOOKINGS TABLE */}
        <h2 className="text-xl text-blue-900 font-bodyFont mb-4">
          All Bookings:
        </h2>
        {bookings.length === 0 ? (
          <p>No bookings found.</p>
        ) : (
          <div className="overflow-x-auto mb-10">
            <table className="min-w-full bg-white shadow border rounded">
              <thead>
                <tr className="bg-blue-900 text-white text-left">
                  <th className="p-2 border">Patient</th>
                  <th className="p-2 border">Test Type</th>
                  <th className="p-2 border">Date</th>
                  <th className="p-2 border">User Name</th>
                  <th className="p-2 border">User Email</th>
                  <th className="p-2 border">Status</th>
                  <th className="p-2 border">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking._id} className="hover:bg-gray-100">
                    <td className="p-2 border">{booking.patientName}</td>
                    <td className="p-2 border">{booking.testType}</td>
                    <td className="p-2 border">
                      {new Date(booking.appointmentDate).toDateString()}
                    </td>
                    <td className="p-2 border">{booking.user?.name}</td>
                    <td className="p-2 border">{booking.user?.email}</td>
                    <td className="p-2 border">
                      {booking.status === "completed" ? (
                        <span className="text-green-600 font-semibold">
                          Completed ✅
                        </span>
                      ) : (
                        <button
                          onClick={() => handleMarkAsComplete(booking._id)}
                          className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700 transition"
                        >
                          Mark as Completed
                        </button>
                      )}
                    </td>
                    <td className="p-2 border flex flex-col gap-2">
                      <button
                        onClick={() => handleDeleteBooking(booking._id)}
                        className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* CONTACT MESSAGES TABLE */}
        {/* --- MESSAGES SECTION --- */}
        <h2 className="text-xl text-blue-900 font-bodyFont mb-4">
          Contact Messages:
        </h2>

        {messages.length === 0 ? (
          <p>No messages found.</p>
        ) : (
          <div className="overflow-x-auto mb-10">
            <table className="min-w-full bg-white shadow border rounded">
              <thead>
                <tr className="bg-blue-900 text-white text-left">
                  <th className="p-2 border">Name</th>
                  <th className="p-2 border">Email</th>
                  <th className="p-2 border">Message</th>
                  <th className="p-2 border">Replied</th>
                  <th className="p-2 border">Actions</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((msg) => (
                  <tr key={msg._id} className="hover:bg-gray-100 align-top">
                    <td className="p-2 border">{msg.name}</td>
                    <td className="p-2 border">{msg.email}</td>
                    <td className="p-2 border">{msg.message}</td>
                    <td className="p-2 border">
                      {msg.isReplied ? "✅ Yes" : "❌ No"}
                    </td>
                    <td className="p-2 border space-y-2">
                      {!msg.isReplied && (
                        <>
                          <button
                            onClick={() =>
                              setReplyOpen((prev) => ({
                                ...prev,
                                [msg._id]: !prev[msg._id],
                              }))
                            }
                            className="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 transition"
                          >
                            {replyOpen[msg._id] ? "Close" : "Reply"}
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => handleDeleteMessage(msg._id)}
                        className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 transition ml-2"
                      >
                        Delete
                      </button>
                      {replyOpen[msg._id] && (
                        <form
                          className="mt-2"
                          onSubmit={(e) => handleReplySubmit(e, msg._id)}
                        >
                          <textarea
                            rows="3"
                            placeholder="Type your reply..."
                            className="w-full border p-2 rounded mb-2"
                            value={replyText[msg._id] || ""}
                            onChange={(e) =>
                              setReplyText({
                                ...replyText,
                                [msg._id]: e.target.value,
                              })
                            }
                            required
                          ></textarea>
                          <button
                            type="submit"
                            className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
                          >
                            Send Reply
                          </button>
                        </form>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

      <div>
        <AdminGallery />
      </div>
    </>
  );
}

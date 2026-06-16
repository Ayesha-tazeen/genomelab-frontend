//only forntend 
// import React from "react";
// import Navbar from "../component/Navbar";
// import { useInView } from "react-intersection-observer";
// import { FaLocationDot } from "react-icons/fa6";
// import { FaPhoneAlt } from "react-icons/fa";
// import { MdAttachEmail } from "react-icons/md";
// export default function Contact() {
//   const { ref, inView } = useInView({
//     triggerOnce: true, // Only animate once
//     threshold: 0.3,     // 30% of the element must be visible
//   });
//   return (
//     <>
//       <Navbar />

//       <section className="w-full py-12 mt-10 px-4 md:px-8 lg:px-16 bg-white">
//         <div ref={ref} className="  max-w-7xl mx-auto justify-center lg:justify-normal flex flex-col lg:flex-row gap-10">
//           {/* Left Text */}
//           {/* Left Text */}
//           <div className="animate-slide-in-left flex-1 flex flex-col justify-between">
//             <div>
//               <h4 className="text-blue-800 font-semibold mb-2">Get In Touch</h4>
//               <h2 className="text-4xl font-titleFont md:text-5xl font-bold text-blue-900 mb-4">
//                 Contact us
//               </h2>
//               <p className="text-gray-600 text-sm    mb-8 max-w-md">
//                 If you have any questions, require assistance, or need to schedule an
//                 appointment, we encourage you to contact us.
//               </p>

//               <h4 className="text-blue-800 font-semibold mb-2">Get More Info</h4>
//               <h3 className="text-2xl  font-titleFont md:text-3xl font-semibold text-blue-900 mb-4">
//                 Contact our support team to get more info
//               </h3>
//               <p className="text-gray-600 text-sm  max-w-md mb-8">
//                 Need more information or have specific inquiries? Our dedicated support team is here to assist you.
//               </p>
//             </div>

//             {/* Divider & Contact Info */}
//             <div className="h-[1px] w-full bg-blue-900 mb-4"></div>
//             <div className="flex flex-col">
//               <h3 className="text-xl md:text-2xl font-semibold text-blue-900 mb-4">
//                 Contact us
//               </h3>
//               <div className="flex  gap-2 text-gray-700">
//                 <FaLocationDot className="text-blue-900 text-xl  pt-1 align-text-top" />
//                 <span className=" text-sm  text-wrap">Deep Complex ,First Floor ,Inderpuri chowk Road,Sadar,HAZARIBAGH-825301 ,Jharkhand , INDIA</span>
//               </div>
//               <div className="flex mt-2  gap-2 text-gray-700">
//                 <FaPhoneAlt className="text-blue-900 text-xl  pt-1 align-text-top" />
//                 <span className=" text-sm  text-wrap">1800-3445-54</span>
//               </div>
//               <div className="flex mt-2  gap-2 text-gray-700">
//                 <MdAttachEmail className="text-blue-900 text-xl  pt-1 align-text-top" />
//                 <span className=" text-sm  text-wrap">xyz@gmailcom</span>
//               </div>
//             </div>
//           </div>


//           {/* Right Form */}
//           <div className="flex-1 animate-slide-in-right bg-blue-900 rounded-lg p-8">
//             <h3 className="text-white text-2xl font-semibold mb-6">
//               Send us a message
//             </h3>
//             <form className="space-y-4">
//               <input
//                 type="text"
//                 placeholder="Your name"
//                 className="w-full p-4 rounded-md bg-blue-800 text-white placeholder-white border border-white focus:outline-none"
//               />
//               <input
//                 type="email"
//                 placeholder="Your email"
//                 className="w-full p-4 rounded-md bg-blue-800 text-white placeholder-white border border-white focus:outline-none"
//               />
//               <textarea
//                 rows="5"
//                 placeholder="Your text"
//                 className="w-full p-4 rounded-md bg-blue-800 text-white placeholder-white border border-white focus:outline-none"
//               ></textarea>
//               <button
//                 type="submit"
//                 className="w-full bg-white text-blue-900 font-semibold py-3 rounded-md hover:bg-gray-200 transition"
//               >
//                 Submit
//               </button>
//             </form>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }



//with backend 

import React, { useState } from "react";
import Navbar from "./Navbar";
import { useInView } from "react-intersection-observer";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { MdAttachEmail } from "react-icons/md";
import API from "../services/api";



export default function Contact() {
  const { ref, inView } = useInView({
     triggerOnce: true,
     threshold: 0.3,
   });

  // 📝 Add form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [status, setStatus] = useState("");

  // 📝 Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    try {
      const res = await API.post("/contact", formData); 
      setStatus(res.data.message || "Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("Something went wrong. Please try again.");
    }
  };


  return (
    <>
      <Navbar />

      <section className="w-full py-12 mt-10 px-4 md:px-8 lg:px-16 bg-white">
        <div
          ref={ref}
          className="max-w-7xl mx-auto justify-center lg:justify-normal flex flex-col lg:flex-row gap-10"
        >
          {/* Left Text */}
         <div className={`${inView ? "animate-slide-in-left" : ""} flex-1 flex flex-col justify-between`}>
            <div>
              <h4 className="text-blue-800 font-semibold mb-2">Get In Touch</h4>
              <h2 className="text-4xl font-titleFont md:text-5xl font-bold text-blue-900 mb-4">
                Contact us
              </h2>
              <p className="text-gray-600 text-sm mb-8 max-w-md">
                If you have any questions, require assistance, or need to schedule an
                appointment, we encourage you to contact us.
              </p>

              <h4 className="text-blue-800 font-semibold mb-2">Get More Info</h4>
              <h3 className="text-2xl font-titleFont md:text-3xl font-semibold text-blue-900 mb-4">
                Contact our support team to get more info
              </h3>
              <p className="text-gray-600 text-sm max-w-md mb-8">
                Need more information or have specific inquiries? Our dedicated support team is here to assist you.
              </p>
            </div>

            {/* Divider & Contact Info */}
            <div className="h-[1px] w-full bg-blue-900 mb-4"></div>
            <div className="flex flex-col">
              <h3 className="text-xl md:text-2xl font-semibold text-blue-900 mb-4">
                Contact us
              </h3>
              <div className="flex gap-2 text-gray-700">
                <FaLocationDot className="text-blue-900 text-xl pt-1 align-text-top" />
                <span className="text-sm text-wrap">
                  Deep Complex, First Floor, Inderpuri chowk Road, Sadar,
                  HAZARIBAGH-825301, Jharkhand, INDIA
                </span>
              </div>
              <div className="flex mt-2 gap-2 text-gray-700">
                <FaPhoneAlt className="text-blue-900 text-xl pt-1 align-text-top" />
                <span className="text-sm text-wrap">1800-3445-54</span>
              </div>
              <div className="flex mt-2 gap-2 text-gray-700">
                <MdAttachEmail className="text-blue-900 text-xl pt-1 align-text-top" />
                <span className="text-sm text-wrap">xyz@gmailcom</span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className={`${inView ? "animate-slide-in-right" : ""} flex-1 bg-blue-900 rounded-lg p-8`}>
            <h3 className="text-white text-2xl font-semibold mb-6">
              Send us a message
            </h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-4 rounded-md bg-blue-800 text-white placeholder-white border border-white focus:outline-none"
              />
              <input
                type="email"
                name="email"
                placeholder="Your email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-4 rounded-md bg-blue-800 text-white placeholder-white border border-white focus:outline-none"
              />
              <textarea
                name="message"
                rows="5"
                placeholder="Your text"
                value={formData.message}
                onChange={handleChange}
                className="w-full p-4 rounded-md bg-blue-800 text-white placeholder-white border border-white focus:outline-none"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-white text-blue-900 font-semibold py-3 rounded-md hover:bg-gray-200 transition"
              >
                Submit
              </button>
              {status && (
                <p className="text-white mt-4">{status}</p>
              )}
            </form>
          </div>
        </div>
      </section>
     
    </>
  );
}

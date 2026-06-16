import React from "react";
import { useInView } from "react-intersection-observer";
import BookingForm from "./BookingForm"; // ✅ Adjust path if needed

export default function BookingSection() {
  // ✅ Hook for intersection observer
  const { ref, inView } = useInView({
    threshold: 0.2, // Trigger when 20% is visible
    triggerOnce: true,
  });

  return (
    <section
      ref={ref}
      className={`w-full flex flex-col md:flex-row items-center justify-center py-12 px-4 md:px-16 bg-gray-100 
        transition-all duration-1000 ease-out
        ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      {/* Left Image */}
      <div className="w-full md:w-1/2 mb-8 md:mb-0 md:mr-8">
        <img
          src="/labb.jpg" // Replace with your own lab image
          alt="Lab"
          className="rounded-lg shadow-lg w-full object-cover h-full max-h-[500px]"
        />
      </div>

      {/* Right Booking Form */}
      <div className="w-full md:w-1/2">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-titleFont text-blue-900 mb-6">
            Book an Appointment
          </h2>
          <BookingForm />
        </div>
      </div>
    </section>
  );
}


import React, { useEffect, useRef } from "react";
import { Link, useNavigate } from 'react-router-dom';

const Hero = () => {
  const textRef = useRef(null);
  const navigate = useNavigate();

  const handleAppointmentClick = () => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/profile");
    } else {
      navigate("/login");
    }
  };

  // useEffect(() => {
  //   const video = document.getElementById("my-video");
  //   video.preload = "auto";
  //   return () => {
  //     video.preload = "none";
  //   };
  // }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fade-in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (textRef.current) {
      observer.observe(textRef.current);
    }
  }, []);

  return (
    <div className="relative w-full overflow-hidden">
      <div className="relative w-full h-[400px] lg:h-[600px] object-fit border-black">
        <video
          id="my-video"
          className="absolute top-0 left-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          preload="auto"
        >
          <source src="./dnavideo.mp4" type="video/mp4" />
        </video>

        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-70"></div>

        <div
          ref={textRef}
          className="absolute top-0 left-0 w-full h-full z-10 flex flex-col justify-center md:mt-5 my-auto  mt-10 mx-auto lg:text-left md:text-left text-center text-white px-4 opacity-0">
          <h2 className="text-base  font-titleFont sm:text-lg mb-2">
            Detailed diagnostic of your body
          </h2>
          <h1 className="text-3xl font-titleFont sm:text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Genome Health Care and <br /> Diagnostic Center
          </h1>
          <p className="max-w-sm sm:max-w-md mx-auto  lg:mx-0 md:max-w-2xl mb-8 text-sm sm:text-base">
            Experience a comprehensive and detailed diagnostic assessment of your body,
            to provide you with a thorough understanding of your overall health.
          </p>
          <div className="mx-auto lg:mx-0">
            <button
              onClick={handleAppointmentClick}
              className="px-2 py-2 justify-center text-center sm:px-2 sm:py-3 border w-[200px] border-white rounded-full hover:bg-white hover:text-black transition text-sm sm:text-base"
            >
              Make An Appointment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;



import React from "react";
import { TbSquareRoundedChevronRight } from "react-icons/tb";
import { useInView } from "react-intersection-observer";

export default function Features() {
  const { ref, inView } = useInView({
    triggerOnce: true, // Only animate once
    threshold: 0.3,     // 30% of the element must be visible
  });

  return (
    <>
      <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-gray-400 to-transparent my-4"></div>

      <div className="w-full h-full p-4">
        <div
          ref={ref}
          className="flex mx-auto justify-center rounded-lg relative w-[90%] lg:w-[75%]"
        >
          <img
            src="/microscope.jpg"
            alt="microscope pic"
            className="w-full overflow-auto rounded-[10px] h-auto z-0"
          />

          {/* Overlay */}
          <div className="absolute top-0 left-0 w-full h-full rounded-[10px] bg-black opacity-50"></div>

          {/* ✅ Content on top */}
          <div className="absolute inset-0  flex items-center justify-center px-6">
            <div
              className={`text-white max-w-2xl z-20 ${
                inView ? "animate-fade-up" : "opacity-0"
              }`}
            >
              <h1 className="text-lg md:text-5xl mt-10  lg:mt-0  font-bold mb-4">
                Laboratory Tests Can Help Detect Diseases Condition.
              </h1>

              <ul className="space-y-4  text-sm lg:text-lg mb-8">
                <li className="flex items-center space-x-2">
                  <TbSquareRoundedChevronRight className="text-xl" />
                  <span >Lead by Passionate Experts</span>
                </li>
                <li className="flex items-center space-x-2">
                  <TbSquareRoundedChevronRight className="text-xl" />
                  <span >
                    Safe diagnoses and effective therapies
                  </span>
                </li>
                <li className="flex items-center space-x-2">
                  <TbSquareRoundedChevronRight className="text-xl" />
                  <span >Affordable Health Packages</span>
                </li>
              </ul>

              <button className="lg:flex  hidden items-center space-x-2 border border-white rounded-full px-2 lg:px-6 py-1 lg:py-3 hover:bg-white hover:text-black transition">
                <span>Watch Video</span>
                <svg
                  className="w-5 h-5 fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 4l12 6-12 6V4z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

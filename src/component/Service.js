import React, { useState } from "react";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useInView } from "react-intersection-observer";
import { FaChevronCircleLeft, FaChevronCircleRight } from "react-icons/fa";




const tabs = [
  {
    name: "Complete Blood Count",
    title: "Complete Blood Count",
    description:
      "Is a test that measures the levels of red blood cells, white blood cells, and platelets in the blood. It is used to diagnose a wide range of medical conditions.",
    image: "testtube.jpg", // replace with your image path
  },
  {
    name: "Urinalysis",
    title: "Urinalysis",
    description:
      "Is a test that examines a urine sample for various compounds, including protein, glucose, and blood cells. It can be used to diagnose urinary tract infections, kidney problems.",
    image: "urine.jpg",
  },
  {
    name: "Lipid Profile",
    title: "Lipid Profile",
    description:
      "Is a blood test that measures the levels of cholesterol and triglycerides in the blood. It is used to monitor the effectiveness of cholesterol-lowering medications.",
    image: "testtube2.jpg",
  },
  {
    name: "Glucose Tolerance Test",
    title: "Glucose Tolerance Test",
    description:
      "Is a test that measures how quickly the body processes glucose. It is used to diagnose diabetes and to monitor blood sugar levels in people with diabetes.",
    image: "glucoseimg.jpg",
  },

];

export default function Services() {
  const [activeTab, setActiveTab] = useState(tabs[0]);


  const textRef = useRef(null);


  const { ref, inView } = useInView({
    triggerOnce: true, // Only animate once
    threshold: 0.3,     // 30% of the element must be visible
  });


  const tabsContainerRef = useRef(null);

  const scrollLeft = () => {
    tabsContainerRef.current.scrollBy({ left: -150, behavior: "smooth" });
  };

  const scrollRight = () => {
    tabsContainerRef.current.scrollBy({ left: 150, behavior: "smooth" });
  };

  return (
    <section className="max-w-[90%] lg:flex lg:flex-row  mx-auto px-4 py-12">
      {/* Left section */}
      <div className="mb-8 flex justify-center flex-col lg:text-left text-center">
        <h4 className="text-blue-900 text-lg font-medium mb-2">Services</h4>
        <h2 ref={ref} className="text-3xl text-wrap lg:text-nowrap font-titleFont animate-fade-in sm:text-4xl font-bold text-blue-900 mb-6">
          Our < br className="hidden lg:flex" />Popular < br className="hidden lg:flex" /> Laboratory  <br />Test < br className="hidden lg:flex" /> Services.
        </h2>
        <Link to="/about" >
          <button className="bg-blue-900 text-white px-2 lg:px-6 py-2 lg:py-4  lg:text-lg text-sm rounded-full shadow-md hover:bg-white hover:text-blue-900 hover:shadow-lg hover:shadow-gray-900 transition">
            View More
          </button></Link>

      </div>

      {/* Tabs */}




      <div className="lg:ml-10">

        <div className="relative lg:ml-10">
          {/* Left arrow */}
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10  text-blue-600 rounded-full bg-white shadow md:hidden"
          >
            <FaChevronCircleLeft/>
          </button>

          {/* Tabs container */}
          <div
            ref={tabsContainerRef}
            className=" flex overflow-x-auto whitespace-nowrap scrollbar-hide mb-6 space-x-6"
          >
            {tabs.map((tab) => (
              <button
                key={tab.name}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 ${activeTab.name === tab.name
                    ? "border-b-2 pl-4 border-blue-900 text-blue-900 font-medium"
                    : "text-gray-800"
                  }`}
              >
                {tab.name}
              </button>
            ))}
          </div>

          {/* Right arrow */}
          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 text-blue-600  bg-white shadow md:hidden"
          >
          < FaChevronCircleRight/>
          </button>
        </div>

        {/* Tab Content */}
        <div className="grid md:grid-cols-2 gap-8 items-center text-center md:text-left">
          <div>
            <h3 className="text-2xl text-blue-900 font-semibold mb-4">
              {activeTab.title}
            </h3>
            <p className="text-gray-600 mb-6">{activeTab.description}</p>
            <button className="text-blue-900 font-medium inline-flex items-center">
              Learn More
              <span className="ml-2">↗</span>
            </button>
          </div>
          <div className=" h-48">
            <img
              src={activeTab.image}
              alt={activeTab.title}
              className="w-full max-w-md max-h-md h-full object-fit rounded shadow mx-auto md:mx-0"
            />
          </div>
        </div>
      </div>

    </section>
  );
}
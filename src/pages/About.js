import React from "react";
import Navbar from '../component/Navbar';
import { useInView } from "react-intersection-observer";
import Gallery from "../component/Gallery";
import Footer from "../component/Footer";

const services = [  // ✅ Use a unique name
  {
    title: "Complete Blood Count",
    description:
      "Is a test that measures the levels of red blood cells, white blood cells, and platelets in the blood. It is used to diagnose a wide range of medical conditions.",
    image: "testtube.jpg",
  },
  {
    title: "Urinalysis",
    description:
      "Is a test that examines a urine sample for various compounds, including protein, glucose, and blood cells. It can be used to diagnose urinary tract infections, kidney problems.",
    image: "urine.jpg",
  },
  {
    title: "Lipid Profile",
    description:
      "Is a blood test that measures the levels of cholesterol and triglycerides in the blood. It is used to monitor the effectiveness of cholesterol-lowering medications.",
    image: "testtube2.jpg",
  },
];


export default function About() {


  const { ref, inView } = useInView({
    triggerOnce: true, // Only animate once
    threshold: 0.3,     // 30% of the element must be visible
  });

  return (

    <>
      <Navbar  />

      <section className="max-w-7xl mx-auto  mt-10 px-4 py-16">
        {/* Headline & Subheadline */}
        <div className="px-4 max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-titleFont font-bold text-blue-900 mb-4">
            About Our Lab
          </h1>
          <p className="text-base md:text-lg text-gray-700 mb-8">
            Welcome to our fully automatic diagnostic lab, the first of its kind in Hazaribagh.
            Our state-of-the-art machines ensure accurate and efficient test results for our patients.
          </p>

         
        </div>

         {/* <div className=" lg:mt-10">
          <Gallery />
        </div> */}

        <div ref={ref} className="flex  mt-20  lg:mb-28 flex-col md:flex-row md:justify-between mb-12">
          <h2 className="lg:text-[70px] text-4xl font-titleFont  font-[900] text-blue-900 animate-slide-in-left">
            Services list
          </h2>
          <p className="max-w-xl  text-gray-600 mt-10 md:mt-0 animate-slide-in-right">
            Our experienced team of professionals utilizes cutting-edge equipment
            and follows strict quality control protocols to ensure the accuracy
            and reliability of every test.
          </p>
        </div>

       
        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              ref={ref}
              key={service.title}
              className="relative animate-fade-up rounded-lg overflow-hidden group shadow-lg cursor-pointer"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/70 to-transparent">
                <h3 className="text-white text-lg font-semibold">
                  {service.title}
                </h3>
              </div>
              {/* Description on hover */}
              <div className="absolute  bottom-0 left-0 w-full p-4 bg-blue-900 bg-opacity-60 text-white translate-y-full group-hover:translate-y-0 transition-all duration-500">
                <h4 className="text-white text-lg font-semibold">
                  {service.title}
                </h4>
                <p className="text-sm mb-4">{service.description}</p>
                {/* <a href="#" className="inline-flex items-center font-semibold">
                  Read more <span className="ml-2">➜</span>
                </a> */}
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer/>
    </>
  );
}

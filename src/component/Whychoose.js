import React from "react";
import { useInView } from "react-intersection-observer";

export default function WhyChoose() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section className="w-full py-12 mt-10 px-4 md:px-8 lg:px-16 bg-white">
      <div
        ref={ref}
        className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10"
      >
        {/* Left Text Block */}
        <div
          className={`flex-1 ${
            inView ? "animate-slide-in-left" : "opacity-0"
          }`}
        >
          <h4 className="text-blue-800 font-semibold mb-2 text-sm md:text-base">
            Why Choose
          </h4>
          <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-blue-900 mb-6">
            We Are Dedicated To Providing Exceptional Services
          </h2>

          {/* Point 1 */}
          <div className="flex items-start gap-2 mb-6">
            <span className="text-blue-800 text-xl">❄️</span>
            <div>
              <h5 className="text-blue-900 font-semibold text-base md:text-lg">
                Advanced Technology and Equipment
              </h5>
              <p className="text-gray-600 text-sm md:text-base">
                We invest in state-of-the-art technology and cutting-edge
                laboratory equipment to ensure accurate and reliable test
                results.
              </p>
            </div>
          </div>

          {/* Point 2 */}
          <div className="flex items-start gap-2 mb-6">
            <span className="text-blue-800 text-xl">❄️</span>
            <div>
              <h5 className="text-blue-900 font-semibold text-base md:text-lg">
                Highly Skilled and Knowledgeable Staff
              </h5>
              <p className="text-gray-600 text-sm md:text-base">
                Our team consists of skilled laboratory professionals, including
                experienced technicians, scientists, and pathologists.
              </p>
            </div>
          </div>

          {/* Point 3 */}
          <div className="flex items-start gap-2">
            <span className="text-blue-800 text-xl">❄️</span>
            <div>
              <h5 className="text-blue-900 font-semibold text-base md:text-lg">
                Accurate and Timely Results
              </h5>
              <p className="text-gray-600 text-sm md:text-base">
                We understand the importance of timely and accurate results in
                healthcare decision-making.
              </p>
            </div>
          </div>
        </div>

        {/* Right Image Block */}
        <div
          className={`flex-1 ${
            inView ? "animate-slide-in-right" : "opacity-0"
          }`}
        >
          <img
            src="/testtube2.jpg"
            alt="Lab tubes"
            className="w-full h-auto rounded-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
}

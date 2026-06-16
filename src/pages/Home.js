// import React from 'react'
// import Navbar from '../component/Navbar'
// import Hero from '../component/Hero'
// import Services from '../component/Service'
// import Features from '../component/Features'
// import WhyChoose from '../component/Whychoose'
// import Footer from '../component/Footer'
// import Snippet from '../component/Snippet'
// import Contact from "../component/Contact"
// import LabCarousel from "../component/LabCarousel"
// import BookingSection from '../component/BookingSection'

// function home() {
//   return (
//     <>

//       <div className='flex flex-col '>
//         <Navbar />
//         <Hero />

//         <Snippet />
//         <div className='lg:mt-60'>  <Services /></div>
//         <div className="flex flex-col items-center justify-center">
//           <LabCarousel />
//         </div>
//         <Features className="mt-10" />
        
//         <BookingSection />
//         <WhyChoose />
//         <Contact />
//         <Footer />

//       </div>


//     </>

//   )
// }

// export default home

import React, { useState, useEffect } from 'react';
import Navbar from '../component/Navbar';
import Hero from '../component/Hero';
import Services from '../component/Service';
import Features from '../component/Features';
import WhyChoose from '../component/Whychoose';
import Footer from '../component/Footer';
import Snippet from '../component/Snippet';
import Contact from "../component/Contact";
import LabCarousel from "../component/LabCarousel";
import BookingSection from '../component/BookingSection';

function Home() {
  // Track user login state
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Example: Check for a token in localStorage
    const token = localStorage.getItem('authToken');
    if (token) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }, []);

  return (
    <>
      <div className='flex flex-col'>
        <Navbar />
        <Hero />
        <Snippet />

        <div className='lg:mt-60'>
          <Services />
        </div>

        <div className="flex flex-col items-center justify-center">
          <LabCarousel />
        </div>

        <Features className="mt-10" />

        {/* ✅ Conditionally show BookingSection */}
        {isLoggedIn && <BookingSection />}

        <WhyChoose />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

export default Home;

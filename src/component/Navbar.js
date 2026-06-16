// import React, { useState, useEffect } from 'react';
// import { Link} from 'react-router-dom';
// import { HiMenu, HiX } from 'react-icons/hi';
// import { FaCircleUser } from "react-icons/fa6";
// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
 
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     setIsLoggedIn(!!token);
//   }, []);

//   return (
//     <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
//       <div className="container mx-auto px-4 py-4 flex justify-between items-center">
//         {/* Logo */}
//         <Link to="/" className="text-2xl font-titleFont font-bold text-blue-600">
//           Genome Diagnostic Center
//         </Link>

//         {/* Desktop Nav Links */}
//         <div className="hidden font-bodyFont lg:text-xl md:flex space-x-8 items-center">
//           <Link to="/" className="text-gray-700 border-b-2 hover:text-blue-600">Home</Link>
//           <Link to="/about" className="text-gray-700 border-b-2 hover:text-blue-600">Services</Link>
//           <Link to="/bookings" className="text-gray-700 border-b-2 hover:text-blue-600">Appointments</Link>
//           <Link to="/contact" className="text-gray-700 border-b-2 hover:text-blue-600">Contact</Link>


//         </div>

//         {/* Desktop Contact Us button */}
//         <div className="hidden md:flex md:flex-row">
        
//           {!isLoggedIn ? (
//             <>
            
//               <Link to="/signup" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">Login/Signup</Link>
//             </>
//           ) : (

//             <Link to="/profile" className="text-4xl text-blue-600 p-1" onClick={() => setIsOpen(false)}><FaCircleUser /></Link>

//           )}
//         </div>

//         {/* Mobile Hamburger Icon */}
//         <div className="md:hidden">
//           <button onClick={() => setIsOpen(!isOpen)} className="text-3xl text-blue-600">
//             {isOpen ? <HiX /> : <HiMenu />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Sidebar */}
//       {isOpen && (
//         <div className={`md:hidden font-titleFont fixed top-0 left-0 w-3/4 h-full bg-white shadow-lg z-50 flex flex-col px-6 py-8 space-y-6 transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
//           <Link to="/" className="text-gray-700 border-b-2 border-gray-400 hover:text-blue-600" onClick={() => setIsOpen(false)}>Home</Link>
//           <Link to="/about" className="text-gray-700 border-b-2 border-gray-400 hover:text-blue-600" onClick={() => setIsOpen(false)}>Services</Link>
//           <Link to="/bookings" className="text-gray-700 border-b-2 border-gray-400 hover:text-blue-600" onClick={() => setIsOpen(false)}>Appointment</Link>
//           <Link to="/contact" className="text-gray-700 border-b-2 border-gray-400 hover:text-blue-600" onClick={() => setIsOpen(false)}>Contact</Link>

//           {!isLoggedIn ? (
//             <>
//               <Link to="/login" className="text-gray-700 border-b-2 border-gray-400 hover:text-blue-600" onClick={() => setIsOpen(false)}>Login</Link>
//               <Link to="/signup" className="text-gray-700 border-b-2 border-gray-400 hover:text-blue-600" onClick={() => setIsOpen(false)}>Signup</Link>
//             </>
//           ) : (
//             <>
//               <Link to="/profile" className="text-gray-700 border-b-2 border-gray-400 hover:text-blue-600" onClick={() => setIsOpen(false)}>Profile </Link>

//             </>
//           )}
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaCircleUser } from "react-icons/fa6";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const navLinkClasses = (path) =>
    location.pathname === path
      ? 'bg-blue-600 text-white px-3 py-1 rounded'
      : 'text-gray-700 hover:text-blue-600';

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-titleFont font-bold text-blue-600">
          Genome Diagnostic Center
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex font-bodyFont text-lg space-x-8 items-center">
          <Link to="/" className={navLinkClasses('/')}>Home</Link>
          <Link to="/about" className={navLinkClasses('/about')}>Services</Link>
         
          <Link to="/contact" className={navLinkClasses('/contact')}>Contact</Link>
        </div>

        {/* Desktop Auth */}
        <div className="hidden md:flex">
          {!isLoggedIn ? (
            <Link to="/signup" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
              Login/Signup
            </Link>
          ) : (
            <Link to="/profile" className="text-4xl text-blue-600 p-1">
              <FaCircleUser />
            </Link>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-3xl text-blue-600">
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50"
          onClick={() => setIsOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="font-titleFont fixed top-0 left-0 w-3/4 h-full bg-white shadow-lg flex flex-col px-6 py-8 space-y-6"
          >
            <Link to="/" className={navLinkClasses('/')} onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/about" className={navLinkClasses('/about')} onClick={() => setIsOpen(false)}>Services</Link>
            <Link to="/contact" className={navLinkClasses('/contact')} onClick={() => setIsOpen(false)}>Contact</Link>

            {!isLoggedIn ? (
              <>
                <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
                <Link to="/signup" onClick={() => setIsOpen(false)}>Signup</Link>
              </>
            ) : (
              <Link to="/profile" onClick={() => setIsOpen(false)}>Profile</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;


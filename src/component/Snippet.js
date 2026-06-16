import React from 'react'
import { Link } from 'react-router-dom'

function Snippet() {
    return (
        <>
            <div className='flex justify-center'>
                <div className=' mx-auto w-[90%] lg:w-[80%] lg:absolute lg:top-[550px]  text-center rounded-xl p-2 lg:p-4 bg-blue-900 bg-opacity-90 text-white '>
                    <h2 className="text-xl  text-wrap font-titleFont md:text-5xl font-bold mb-4 text-white">
                        First Fully Automatic Laboratory <br className='hidden md:block ' /> In Hazaribagh
                    </h2>
                    <div className='flex flex-col gap-5 justify-center align-middle md:flex-row'>
                        <p className="text-white text-sm md:text-lg  mb-6">
                            Our lab in Hazaribagh is the region's first facility equipped with fully automatic diagnostic machines.
                            This advanced setup ensures faster, highly accurate test results with minimal human error.
                            By investing in the latest automation technology, we provide our patients and healthcare professionals
                            with standardized, reliable, and high-quality testing services, contributing to better healthcare outcomes.
                        </p>
<Link to="/about">
<button className="border mx-auto my-auto h-fit w-fit text-nowrap px-6 py-3 rounded-full text-white hover:bg-white hover:text-blue-900 transition">
                            About Us
                        </button></Link>
                        
                    </div>
                </div>
            </div>
        </>
    )
}

export default Snippet
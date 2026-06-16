import React from 'react'
import Navbar from '../component/Navbar'
import SignupForm from '../component/SignupForm'

function signupPage() {
  return (
   <>
   <Navbar/>
   <div className='mt-20'>
    <SignupForm />
   </div>
   


   </>
  )
}

export default signupPage
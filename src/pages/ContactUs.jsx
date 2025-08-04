import React from 'react'
import { IoIosChatboxes } from "react-icons/io";
import { FaMapLocationDot } from "react-icons/fa6";
import { IoCall } from "react-icons/io5";
import ContactUsForm from '../components/ContactPage/ContactUsForm';
import Footer from '../components/common/Footer';

const ContactUs = () => {

  return (
    <div className='text-richblack-5 font-semibold'>

        {/* first div */}
        <div className="mx-auto py-5 w-full flex justify-center gap-12 mt-20 mb-10">

            <div className='flex flex-col w-[25%] h-[400px] gap-1 rounded-md bg-richblack-800'>

                <div className='flex gap-3 mt-2 p-4'>
                    <div className='text-2xl mt-1 font-bold text-richblack-300'><IoIosChatboxes /></div>
                    <div className='flex flex-col'>
                        <h1>chat on us</h1>
                        <p className='font-medium text-richblack-400'>
                            Our friendly team is here to help @email address
                        </p>
                    </div>
                </div>
                <div className='flex gap-3 mt-2 p-4'>
                    <div className='text-2xl mt-1 font-bold text-richblack-300'><FaMapLocationDot /></div>
                    <div className='flex flex-col'>
                        <h1>Visit us</h1>
                        <p className='font-medium text-richblack-400'>
                            Come and say hello at our office HQ Here is the location/ address
                        </p>
                    </div>
                </div>
                <div className='flex gap-3 mt-2 p-4'>
                    <div className='text-2xl mt-1 font-bold text-richblack-300'><IoCall /></div>
                    <div className='flex flex-col'>
                        <h1>Call us</h1>
                        <p className='font-medium text-richblack-400'>
                            Monday to Friday from 8am to 5pm +123 456 789
                        </p>
                    </div>
                </div>
            </div>
            
            <div className='border rounded border-richblack-600 p-10 flex flex-col w-[40%] gap-1'>
                <h1 className='text-3xl font-bold'>Got a Idea? We’ve got the skills. Let’s team up</h1>
                <p className='font-medium text-richblack-400 mb-8'>Tall us more about yourself and what you’re got in mind.</p>

                <ContactUsForm />
            </div>

        </div>
        
        {/* second div */}
        <div className='text-center h-[150px] mt-20 text-3xl font-semibold text-richblack-10 mb-10'>
            Reviews From Other Learners
        </div>

        {/* third div  */}
        <div>
            <Footer />
        </div>

    </div>
  )
}

export default ContactUs
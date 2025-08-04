import React from 'react'
import { useNavigate } from 'react-router-dom';
import { IoIosArrowBack } from "react-icons/io";
import ChangeProfilePicture from "./ChangeProfilePicture"
import EditProfile from "./EditProfile"
import ChangePassword from "./ChangePassword"
import DeleteAccount from "./DeleteAccount"


const index = () => {

    const navigate = useNavigate();

    function clickHandler(){
        navigate(-1);
    }

  return (
    <>
        <div className='text-white w-full min-h-screen'>

                {/* section 1 */}
                <div className="p-5 mb-6" >
                    <div className='flex gap-x-1 items-center pb-4'>
                       <IoIosArrowBack className='text-lg text-richblack-200' />
                       <button onClick={clickHandler} className='text-md text-richblack-200'>Back</button>
                    </div>
                    <p className='text-3xl font-medium'>Edit Profile</p>
                </div> 

                {/* section 2            */}
                <ChangeProfilePicture />

                {/* section 3  */}
                <EditProfile />

                {/* UpdatePassword */}
                <ChangePassword />

                {/* delete account */}
                <DeleteAccount/>

        </div>
    </>
  )
}

export default index
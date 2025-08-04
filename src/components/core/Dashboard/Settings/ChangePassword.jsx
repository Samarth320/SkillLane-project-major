import React, { useState } from 'react'
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai"
import IconBtn from "../../../common/IconBtn"
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {ChangePassword} from "../../../../services/operations/SettingsAPI"

const UpdatePassword = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const {token} = useSelector((state)=>state.auth)

    const [passwordData , setPasswordData] = useState({
        currentPassword:"",
        newPassword:""
    })

    const {currentPassword , newPassword} = passwordData

    const [showPassword , setShowPassword] = useState(false)
    const [showConfirmPassword , setShowConfirmPassword] = useState(false)

    function HandleChange(e){
        setPasswordData((prevData)=>(
            {
                ...prevData,
                [e.target.name]:e.target.value
            }
        ))
    }

    async function HandleSubmit(e){
        e.preventDefault();

        const data = {
          oldPassword : currentPassword,
          newPassword : newPassword,
          confirmNewPassword : newPassword
        }

        try{
            await dispatch(ChangePassword(token,data));
            console.log("call gayi")
        }
        catch(error){
            console.log("error occur in api request of change password " , error.message);
        }
    }

    // console.log("updated password is" , passwordData);

  return (
    <div>

      <form onSubmit={HandleSubmit}>
        <div className="w-9/12 mx-auto bg-richblack-800 rounded-md border-[1px] border-richblack-700 px-7 py-3">

            <p className="text-xl text-white mb-5">Password</p>

            <div className='flex w-full items-center justify-between mb-4'>

                <label className="w-[45%] relative">
                    <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
                       Current Password <sup className="text-pink-200">*</sup>
                    </p>
                    <input 
                        required
                        type={showPassword ? "text" : "password"}
                        name="currentPassword"
                        value={currentPassword}
                        onChange={HandleChange}
                        placeholder='Enter Current Password'

                        style={{
                            boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
                        }}
                        className="w-[100%] p-[8px] bg-richblack-700 rounded text-richblack-100"
                        />

                    <span onClick={()=> setShowPassword((prev)=> !prev)}
                          className="absolute right-3 top-[38px] z-[10] cursor-pointer">

                          {
                            showPassword ? ( <AiOutlineEye fontSize={24} fill="#AFB2BF" />) :
                                           (<AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF" />) 
                                            
                          }
                    </span>    

                </label>

                <label className="w-[45%] relative">
                    <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
                       Change Password <sup className="text-pink-200">*</sup>
                    </p>
                    <input 
                        required
                        type={showConfirmPassword ? "text" : "password"}
                        name="newPassword"
                        value={newPassword}
                        onChange={HandleChange}
                        placeholder="Enter New Password"

                        style={{
                            boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
                        }}
                        className="w-[100%] p-[8px] bg-richblack-700 rounded text-richblack-100"
                        />

                    <span onClick={()=> setShowConfirmPassword((prev)=> !prev)}
                          className="absolute right-3 top-[38px] z-[10] cursor-pointer">

                          {
                            showConfirmPassword ? ( <AiOutlineEye fontSize={24} fill="#AFB2BF" />) :

                                                  (<AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF" />) 
                                           
                          }
                    </span>    

                </label>

            </div>

            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => {
                  navigate("/dashboard/my-profile")
                }}
                className='h-[40px] bg-richblack-700 text-richblack-50 text-center text-[13px] px-4 py-2 cursor-pointer
                                                                    rounded-md font-semibold hover:scale-95 transition-all duration-200'
              >
                Cancel
              </button>

              <button type="submit" className='text-black h-[40px] bg-yellow-50 text-center text-[13px] px-4 py-2 cursor-pointer
                                                                    rounded-md font-semibold hover:scale-95 transition-all duration-200'>
                update
              </button>
            </div>

        </div>
      </form>  

    </div>
  )
}

export default UpdatePassword
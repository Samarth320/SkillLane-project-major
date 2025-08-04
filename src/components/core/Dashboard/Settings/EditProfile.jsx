import { useState } from "react"
import IconBtn from "../../../common/IconBtn"
import { updateProfile } from "../../../../services/operations/SettingsAPI"
import { useDispatch, useSelector } from "react-redux"

function EditProfile(){

    const dispatch = useDispatch();
    const {token} = useSelector((state) => state.auth);
    const {profile} = useSelector((state)=>state.profile);

    const [ProfileData , setProfileData ] = useState({
        firstName:"",
        lastName:"",
        dob:"",
        gender:"",
        phoneNumber:"",
        About:""
    })

    const {firstName ,lastName,dob,gender,phoneNumber,About} = ProfileData

    function HandleChange(e){
        setProfileData((prevData)=>(
            {
                ...prevData,
                [e.target.name]:e.target.value,
            }
        ))
    }


    const submitProfileForm = async (e) => {
        e.preventDefault();
        console.log("profile is" , ProfileData);
        
        try {
          dispatch(updateProfile(token, ProfileData))
        } catch (error) {
          console.log("ERROR MESSAGE - ", error.message)
        }
      }


    return (
        <div>

            <div className="w-9/12 mx-auto bg-richblack-800 rounded-md border-[1px] border-richblack-700 px-7 py-5 mb-7">

             <h1 className="text-xl text-white mb-4">Profile Information</h1>
             
              <form onSubmit={submitProfileForm}>

                <div className="w-full flex flex-col gap-y-2">

                    {/* firstname last name  */}
                    <div className="w-full flex justify-between mb-4">
                            <label className="w-[45%]">
                                <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">First Name</p>
                                <input 
                                    type="text"
                                    placeholder="********"
                                    name = "firstName"
                                    onChange={HandleChange}
                                    value = {firstName}

                                    style={{
                                        boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
                                    }}

                                    className="w-[100%] p-[8px] bg-richblack-700 rounded text-richblack-100"
                                />

                                <p className="text-sm text-richblack-500 italic mt-1">Name entered above will be use for all issued certificates</p>
                            </label>

                            <label className="w-[45%]">
                                <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">Last Name</p>
                                <input 
                                    type="text"
                                    placeholder="********"
                                    name = "lastName"
                                    onChange={HandleChange}
                                    value = {lastName}

                                    style={{
                                        boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
                                    }}

                                    className="w-[100%] p-[8px] bg-richblack-700 rounded text-richblack-100"
                                />

                                <p className="text-sm text-richblack-500 italic mt-1">Name entered above will be use for all issued certificates</p>
                            </label>

                    </div>
                 
                    {/* dob and gender */}
                    <div className="w-full flex justify-between mb-4">

                        <label className="w-[45%]">
                           <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">Date of Birth</p>
                           <input
                             type="date"
                             name="dob"
                             value={dob}
                             placeholder="dd/mm/yyyy"
                             onChange={HandleChange}

                             style={{
                                        boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
                                    }}

                            className="w-[100%] p-[8px] bg-richblack-700 rounded text-richblack-100"
                              />
                        </label>

                        <label className="w-[45%]" >
                            <p className="text-[0.875rem] leading-[1.375rem] text-richblack-5 mb-1">Gender</p>

                          <div className="flex gap-x-8 p-[9px] bg-richblack-700 rounded " 
                              style={{
                                        boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
                                    }}>                 
                            <div className="flex gap-x-2">
                                <input 
                                    type="radio"
                                    id="male"
                                    name="gender"
                                    value="male"
                                    onClick={HandleChange}
                                    className="appearance-none w-[25px] h-[25px] rounded-full border-4 border-richblack-500 bg-richblack-700 checked:bg-yellow-50 checked:border-white"
                                />
                                <label for="male">Male</label>            
                            </div>   

                            <div className="flex gap-x-2">
                                <input 
                                    type="radio"
                                    id="female"
                                    name="gender"
                                    value="female"
                                    onClick={HandleChange}
                                    className="appearance-none w-[25px] h-[25px] rounded-full border-4 border-richblack-500 bg-richblack-700 checked:bg-yellow-50 checked:border-white"
                                />
                                <label for="female">female</label>            
                            </div>  

                            <div className="flex gap-x-2">
                                <input 
                                    type="radio"
                                    id="other"
                                    name="gender"
                                    value="other"
                                    onClick={HandleChange}
                                    className="appearance-none w-[25px] h-[25px] rounded-full border-4 border-richblack-500 bg-richblack-700 checked:bg-yellow-50 checked:border-white"
                                />
                                <label for="other">Other</label>            
                            </div> 
                         </div>      
                        </label>
                    </div>


                    <div className="w-full flex justify-between mb-4">

                      {/* phone number field */}
                      <label class="flex flex-col w-[45%]">
                        <p className="text-sm text-white mb-1">Phone Number</p>

                        <div className="flex gap-x-2">
                            <select
                                style={{
                                            boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
                                        }}

                                className="w-[20%] p-[4px] bg-richblack-700 rounded text-richblack-100">
                                        
                                <option>+91</option>
                                <option>+1</option>
                                <option>+44</option>
                            </select>

                            <input
                                name = "phoneNumber"
                                value = {phoneNumber}
                                onChange={HandleChange}
                                type="text"
                                placeholder="12345 67890"
                                style={{
                                            boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
                                        }}

                                className="w-[80%] p-[8px] bg-richblack-700 rounded text-richblack-100"/>
                        </div>
                      </label>
                       
                       {/* about field */}
                      <label className="flex flex-col w-[45%]">
                        <p className="text-sm text-white mb-1">About</p>
                        <input
                            type="text"
                            name="About"
                            value={About}
                            onChange={HandleChange}
                            placeholder="Enter Bio Details"
                            style={{
                                            boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
                                        }}

                            className="w-[100%] p-[8px] bg-richblack-700 rounded text-richblack-100"                        />
                      </label>
                    </div>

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
                    <IconBtn type="submit" text="Save" customClasses="text-black h-[40px] bg-yellow-50 text-center text-[13px] px-4 py-2 cursor-pointer
                                                                    rounded-md font-semibold hover:scale-95 transition-all duration-200"/>
                </div>
            </form>                            
            
            </div>

        </div>
    )

    
}

export default EditProfile
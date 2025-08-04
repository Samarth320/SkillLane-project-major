import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import IconBtn from "../../common/IconBtn";
import { BiEdit } from "react-icons/bi";
import { formattedDate } from "../../../utils/formattedDate";

function MyProfile()
{

    const {user} = useSelector((state)=> state.profile)
    const navigate = useNavigate();

    const clickHandler = ()=>{
        navigate("/dashboard/settings");
    }

    return (
        <div className="text-white w-[80%] rounded px-10 py-2 mx-auto">
        
            <h1 className="font-medium text-3xl mb-8">
               My Profile
            </h1>
            
            {/* section 1 */}
            <div className="flex items-center px-7 py-4 justify-between rounded bg-richblack-800 mb-5">

                <div className="flex gap-x-4">
                    <img src={user?.image} alt={`profile-${user?.firstName}`}
                         className="aspect-sqaure w-[78px] rounded-full object-cover" />
                    <div className="flex flex-col gap-y-1 mt-3">
                        <p className="text-white"> {user?.firstName + " " + user?.lastName} </p>
                        <p className="text-richblack-300"> {user?.email} </p>
                    </div>
                </div>

                <IconBtn text="Edit" onclick={clickHandler} customClasses={"flex gap-x-2 items-center text-black h-[20%] bg-yellow-50 text-center text-[13px] px-3 py-2 rounded-md font-bold"}>
                    <BiEdit className="text-lg" />
                </IconBtn>
            </div>

            {/* section 2 */}
            <div className="flex flex-col px-7 py-8 bg-richblack-800 rounded">

                <div className="flex justify-between">
                    <p>About</p>
                    <IconBtn text="Edit" onclick={clickHandler}
                             customClasses={"flex gap-x-2 items-center text-black h-[20%] bg-yellow-50 text-center text-[13px] px-3 py-2 rounded-md font-bold"} >
                         <BiEdit className="text-lg" />
                    </IconBtn>
                </div>

                <div className="appearance-none text-richblack-300 bg-richblack-800 border-none py-2 outline-none" >
                    <p>{user?.additionalDetails?.about ? user?.additionalDetails?.about : "Enter Additional Details"}</p>
                </div>
               
            </div>

            {/* section 3 */}
            <div className="flex rounded justify-between bg-richblack-800 px-8 py-4 mt-5">
                <div className="flex flex-col gap-y-7">
                        <div>
                        <p className="mb-2 text-sm text-richblack-600">First Name</p>
                        <p className="text-sm font-medium text-richblack-5">
                            {user?.firstName}
                        </p>
                        </div>
                        <div>
                        <p className="mb-2 text-sm text-richblack-600">Email</p>
                        <p className="text-sm font-medium text-richblack-5">
                            {user?.email}
                        </p>
                        </div>
                        <div>
                        <p className="mb-2 text-sm text-richblack-600">Gender</p>
                        <p className="text-sm font-medium text-richblack-5">
                            {user?.additionalDetails?.gender ?? "Add Gender"}
                        </p>
                        </div>
                </div>
                <div className="flex flex-col gap-y-7">
                        <div>
                        <p className="mb-2 text-sm text-richblack-600">Last Name</p>
                        <p className="text-sm font-medium text-richblack-5">
                            {user?.lastName}
                        </p>
                        </div>
                        <div>
                        <p className="mb-2 text-sm text-richblack-600">Phone Number</p>
                        <p className="text-sm font-medium text-richblack-5">
                            {user?.additionalDetails?.contactNumber ?? "Add Contact Number"}
                        </p>
                        </div>
                        <div>
                    <p className="mb-2 text-sm text-richblack-600">Date Of Birth</p>
                    <p className="text-sm font-medium text-richblack-5">
                        {formattedDate(user?.additionalDetails?.dateOfBirth) ??
                        "Add Date Of Birth"}
                    </p>
                    </div>
                </div>
            </div>

            
        </div>
    );
}

export default MyProfile
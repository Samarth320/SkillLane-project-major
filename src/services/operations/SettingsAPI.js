import { apiConnector } from "../apiconnector"
import {settingsEndpoints} from "../apis"
import {setUser} from "../../slices/profileSlice"
import toast from "react-hot-toast"
import {setToken, setSignupData} from "../../slices/authReducer"
import { useSelector } from "react-redux"


const {
    UPDATE_DISPLAY_PICTURE_API,
    UPDATE_PROFILE_API,
    CHANGE_PASSWORD_API,
    DELETE_PROFILE_API,
  } = settingsEndpoints


export function updateDisplayPicture(token,formData)
{
    return async (dispatch) => {

        const toastId = toast.loading("Loading...")

        try{
            const response = await apiConnector("PUT" , UPDATE_DISPLAY_PICTURE_API , formData , 
                                                {
                                                    "Content-Type": "multipart/form-data",
                                                     Authorization: `Bearer ${token}`,
                                                }
              )

              console.log("updateDisplayPicture response" , response);

              if (!response.data.success) {
                throw new Error(response.data.message)
              }
              toast.success("Display Picture Updated Successfully")

              dispatch(setUser(response.data.data));
        }
        catch(error){
            console.log("UPDATE_DISPLAY_PICTURE_API API ERROR............", error)
            toast.error("Could Not Update Display Picture")
        }

        toast.dismiss(toastId)
    }
}

export function ChangePassword(token,data) {

    return async (dispatch)=>{

        const toastId = toast.loading("Loading...")

        try{
            const response = await apiConnector("PUT" , CHANGE_PASSWORD_API , data , 
                                                {
                                                    "Content-Type": "application/json",
                                                    Authorization : `Bearer ${token}`
                                                }
            )

            console.log("ChangePassword api response" , response)

            if (!response.data.success) {
                throw new Error(response.data.message)
              }
              toast.success("Password Changed successfully")

            // dispatch(setUser(response.data.data));  
        }
        catch(error){
            console.log("ChangePassword API error " , error)
            toast.error("Failed to Change Password")
        }

        toast.dismiss(toastId)
    }
}

export function deleteProfile(token,navigate)
{
    return async(dispatch)=>{

        const toastId = toast.loading("Loading...")

        try{
            const response = await apiConnector("DELETE" , DELETE_PROFILE_API , {token:token},
                                                                {
                                                                    "Content-Type": "application/json",
                                                                    Authorization : `Bearer ${token}`
                                                                }
                                                            )    

            console.log("deleteProfile api response" , response)

            if (!response.data.success) {
                throw new Error(response.data.message)
              }

            dispatch(setSignupData(null));
            dispatch(setUser(null));
            dispatch(setToken(null));
            localStorage.getItem("token") ? localStorage.removeItem("token") : ""
            localStorage.getItem("user") ? localStorage.removeItem("user") : ""

            toast.success("Account deleted successfully")
        }
        catch(error)
        {
            console.log("deleteProfile API error " , error)
            toast.error("Failed to deleteProfile")
        }

        toast.dismiss(toastId)
    }
}

export function updateProfile(token,data)
{
    return async(dispatch)=>{
        const toastId = toast.loading("Loading...")

        try {
            const response = await apiConnector("PUT", UPDATE_PROFILE_API, data, 
                {
                    "Content-Type": "application/json",
                    Authorization : `Bearer ${token}`
                }
            )

            if (!response.data.success) {
                throw new Error(response.data.message)
            }
            
            dispatch(setUser({...response.data.updatedUserDetails}))

            console.log("UPDATE_PROFILE_API RESPONSE............", response)
            toast.success("profile updated successfully");
        }
        catch(error){
            console.log("UPDATE_PROFILE_API API ERROR............", error)
            toast.error("Could Not Update Profile")
        }

        toast.dismiss(toastId)
    }
}

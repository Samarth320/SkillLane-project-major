import { apiConnector } from "../apiconnector";
import { profileEndpoints } from "../apis"
import {toast} from "react-hot-toast"

const {
    GET_USER_ENROLLED_COURSES_API
} = profileEndpoints;

export async function getUserEnrolledCourses(token)
{
    let result = []

    const toastId = toast.loading("Loading...")

    try{
        const response = await apiConnector("GET" , GET_USER_ENROLLED_COURSES_API , null , { Authorization : `Bearer ${token}`} )
        
         console.log(
          "GET_USER_ENROLLED_COURSES_API API RESPONSE............",
          response
        )
        
        if (!response.data.success) {
            throw new Error(response.data.message)
          }

        result = response.data.data
    }
    catch(error)
    {
        console.log("GET_USER_ENROLLED_COURSES_API API ERROR............", error)
        toast.error("Could Not Get Enrolled Courses")
    }

    toast.dismiss(toastId)

    return result;
} 
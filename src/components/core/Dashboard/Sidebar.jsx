import React, { useState } from 'react'
import {sidebarLinks} from "../../../data/dashboard-links"
import {logout} from "../../../services/operations/authAPI"
import { useDispatch, useSelector } from 'react-redux'
import SidebarLink from './SidebarLink'
import { useNavigate } from 'react-router-dom' 
import {VscSignOut} from "react-icons/vsc"
import ConfirmationModal from '../../common/ConfirmationModal'


const Sidebar = () => {

    const {user , loading:profileLoading} = useSelector((state) => state.profile);
    const {loading:authLoading} = useSelector((state) => state.auth);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [confirmationModal , setConfirmationModal] = useState(null);

    if(profileLoading || authLoading){
        return(
         <div className='spinner'>
             Loading ...
         </div>
        )
     }  

    const [backgroundColor , setBackgroundColor] = useState(false); 

  return (

    <>
    <div>

            <div className='flex flex-col border-r-[1px] min-w-[222px] border-r-richblack-700 
                h-[calc(100vh-3.5rem)] bg-richblack-800'>
                
                {/* first 3-4 links */}
                <div className='flex flex-col '>
                    {
                        sidebarLinks.map((link) => {
                            if(link.type && user.accountType !== link.type) return null;

                            return <SidebarLink key={link.id} link={link} iconName={link.icon}/>
                        })
                    }
                </div>

                {/* horizontal line    */}
                <div className='h-[1px] mx-auto w-10/12 bg-richblack-600 mt-6 mb-6'></div>

                {/* setting and logout     */}
                <div className='flex flex-col'>

                    <SidebarLink link={{name:"Settings" , path:"dashboard/settings"}}  iconName={"VscSettingsGear"}/>

                    <button onClick={()=>{ 
                        setConfirmationModal({
                        text1 : "Are you Sure",
                        text2 : "You will be Logged out of your account",
                        btn2Text : "Cancel",
                        btn1Text : "Logout",
                        btn1Handler : ()=> dispatch(logout(navigate)),
                        btn2Handler : ()=> setConfirmationModal(null)
                    })
                    
                    setBackgroundColor(true)}}

                    className={`text-sm text-richblack-50 font-medium px-8 py-2 ${backgroundColor ? "bg-yellow-800" : "bg-opacity-0"}`}
                    >
                        <div className='flex items-center gap-x-2'>
                            <VscSignOut className='text-lg' />
                            <span>Logout</span>
                        </div>

                    </button>

                </div>

            </div>

    </div>

    {confirmationModal && <ConfirmationModal modalData={confirmationModal} setBackgroundColor={setBackgroundColor}/>}

    </> 
  ) 
}

export default Sidebar 
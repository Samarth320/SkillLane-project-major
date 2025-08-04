// import React, { useState , useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux';
// import IconBtn from '../../common/IconBtn';
// import { FiUpload } from "react-icons/fi"
// import {updateDisplayPicture} from "../../../services/operations/SettingsAPI"

// const Settings = () => {

//     const {user} = useSelector((state)=> state.profile)
//     const {token} = useSelector((state)=> state.auth)
//     const dispatch = useDispatch();


//     const [loading, setLoading] = useState(false)
//     const [imageFile, setImageFile] = useState(null)
//     const [previewSource, setPreviewSource] = useState(null)
    

//     const handleFileChange = (e) => {
//         const file = e.target.files[0]
//         console.log(e.target.files)
//         console.log(file)
//         if (file) {
//           setImageFile(file)
//           console.log("image file is",imageFile)
//           previewFile(file)
//         }
//       }

//       const previewFile = (file) => {
//         const reader = new FileReader();
//         reader.readAsDataURL(file)
//         reader.onloadend = () => {
//           setPreviewSource(reader.result);
//         }
//         console.log("preview file is",previewSource)
//       }
    
//       const handleFileUpload = () => {
//         try {
//           console.log("uploading...")
//           setLoading(true)
//           const formData = new FormData()
//           formData.append("displayPicture", imageFile)
//           // console.log("formdata", formData)
//           dispatch(updateDisplayPicture(token, formData)).then(() => {
//             setLoading(false)
//           })
//         } catch (error) {
//           console.log("ERROR MESSAGE - ", error.message)
//         }
//       }



//   return (
//     <div>

//                 {/* section 2 Profile picture uploader */}
//                 <div className='w-10/12 mx-auto'>

//                         <div className='flex items-center gap-x-8 bg-richblack-800 rounded-md border-[1px] border-richblack-700 px-7 py-5'>
//                                 <img src={previewSource || user?.image} className='rounded-full w-[100px] h-[100px]'/>

//                                 <div className='flex flex-col gap-y-3'>
//                                     <div className="font-medium text-richblack-50 p-1">
//                                       Change profile picture
//                                     </div>

//                                     <div className='flex gap-x-4'>

//                                         <IconBtn customClasses="text-black h-[40px] bg-yellow-50 text-center text-[13px] px-4 py-2 
//                                                                 rounded-md font-semibold hover:scale-95 transition-all duration-200">
//                                             <label for="profile-picture">Select
//                                             <input type="file" accept="image/png, image/gif, image/jpeg" id="profile-picture" onChange={handleFileChange} className="hidden" /> </label>
//                                         </IconBtn>

//                                         <IconBtn text={loading ? ("uploading"):("upload")} customClasses="text-richblack-200 h-[40px] bg-richblack-700 text-center 
//                                                                 text-[13px] px-4 py-2 rounded-md font-semibold hover:scale-95 transition-all duration-200" 
//                                                                 onclick={handleFileUpload}
//                                         >
//                                                  {!loading && (
//                                                     <FiUpload className="text-lg text-yellow-50" />
//                                                 )}
//                                         </IconBtn>
//                                     </div>
//                                 </div>
//                         </div> 
//                 </div>

//     </div>
//   )
// }

// export default Settings

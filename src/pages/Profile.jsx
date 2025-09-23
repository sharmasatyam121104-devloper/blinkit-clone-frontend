import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import UserProfileAvatarEdit from '../components/UserProfileAvatarEdit';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';
import { setUserDetails } from '../store/userSlice';
import fetchUserDetails from '../utils/fetchUserDetails';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Profile = () => {
    const user = useSelector(state => state.user)
    const dispatch = useDispatch()
    const [openProfileAvatarEdit,setProfileAvatarEdit] = useState(false)
    const [userData,setUserData] = useState({
        name : user.name,
        email : user.email,
        mobile : user.mobile,
    })
    const [loading,setLoading] = useState(false)

    useEffect(()=>{
        setUserData({
            name : user.name,
            email : user.email,
            mobile : user.mobile,
        })
    },[user])

    const handleOnChange  = (e)=>{
        const { name, value} = e.target 
        setUserData((preve)=>({...preve,[name]:value}))
    }

    const handleSubmit = async(e)=>{
        e.preventDefault()
        
        try {
            setLoading(true)
            const response = await Axios({
                ...SummaryApi.updateUserDetails,
                data : userData
            })
            const { data : responseData } = response

            if(responseData.success){
                toast.success(responseData.message)  // ✅ Success toast
                const userData = await fetchUserDetails()
                dispatch(setUserDetails(userData.data))
            } else {
                toast.error(responseData.message || "Update failed") // ❌ Failure toast
            }

        } catch (error) {
            AxiosToastError(error)
            toast.error("Something went wrong!") // ❌ Network/server error toast
        } finally{
            setLoading(false)
        }
    }

    return (
        <div className='max-w-2xl mx-auto p-4 sm:p-6 md:p-8'>

          {/* Avatar Section */}
<div className="flex flex-col items-center relative">
  <div className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full overflow-hidden shadow-lg bg-gray-100 flex items-center justify-center">
      {user.avatar ? (
          <img alt={user.name} src={user.avatar} className="w-full h-full object-cover rounded-full"/>
      ) : (
          <i className="ri-user-fill text-6xl sm:text-7xl md:text-8xl text-gray-300"></i>
      )}

      {/* Edit Avatar Button */}
      <button
          onClick={()=>setProfileAvatarEdit(true)}
          className="absolute bottom-2 right-2 bg-indigo-600 hover:bg-indigo-700 text-white p-2 sm:p-3 rounded-full shadow-md flex items-center justify-center transition-transform transform hover:scale-110"
          title="Edit Avatar"
      >
          <i className="ri-edit-line text-lg sm:text-xl"></i>
      </button>
  </div>

  {openProfileAvatarEdit && <UserProfileAvatarEdit close={()=>setProfileAvatarEdit(false)}/>}
</div>


            {/* Profile Form */}
            <form onSubmit={handleSubmit} className="mt-6 w-full bg-white rounded-xl shadow-md p-6 flex flex-col gap-4">
                <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">Update Profile</h2>

                <div className="flex flex-col">
                    <label className="text-gray-600 font-medium mb-1">Name</label>
                    <input type="text" name="name" value={userData.name} onChange={handleOnChange}
                        className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Enter your name" required/>
                </div>

                <div className="flex flex-col">
                    <label className="text-gray-600 font-medium mb-1">Email</label>
                    <input type="email" name="email" value={userData.email} onChange={handleOnChange}
                        className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Enter your email" required/>
                </div>

                <div className="flex flex-col">
                    <label className="text-gray-600 font-medium mb-1">Mobile</label>
                    <input type="text" name="mobile" value={userData.mobile} onChange={handleOnChange}
                        className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Enter your mobile"/>
                </div>

                <button type="submit" disabled={loading}
                    className="mt-4 bg-indigo-600 text-white font-semibold rounded-lg px-4 py-2 shadow hover:bg-indigo-700 transition duration-200">
                    {loading ? "Updating..." : "Update Profile"}
                </button>
            </form>

            {/* Toast Container */}
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={true} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover/>
        </div>
    )
}

export default Profile

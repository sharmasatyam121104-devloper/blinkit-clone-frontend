import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Axios from '../utils/Axios'
import SummaryApi from '../common/SummaryApi'
import AxiosToastError from '../utils/AxiosToastError'
import { updatedAvatar } from '../store/userSlice'

const UserProfileAvatarEdit = ({ close }) => {
    const user = useSelector(state => state.user)
    const dispatch = useDispatch()
    const [loading, setLoading] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
    }

    const handleUploadAvatarImage = async (e) => {
        const file = e.target.files[0]
        if (!file) return

        const formData = new FormData()
        formData.append('avatar', file)

        try {
            setLoading(true)
            const response = await Axios({
                ...SummaryApi.uploadAvatar,
                data: formData
            })
            const { data: responseData } = response
            dispatch(updatedAvatar(responseData.data.avatar))
        } catch (error) {
            AxiosToastError(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className='fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4'>
            <div className='bg-white w-full max-w-md rounded-2xl p-6 flex flex-col items-center shadow-2xl relative animate-fadeIn'>
                {/* Close Button */}
                <button 
                    onClick={close} 
                    className='absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition'
                >
                    <i className="ri-close-circle-line text-2xl"></i>
                </button>

                {/* Avatar */}
                <div className='w-28 h-28 sm:w-32 sm:h-32 bg-gray-100 flex items-center justify-center rounded-full overflow-hidden shadow-md mb-5'>
                    {
                        user.avatar ? (
                            <img 
                                alt={user.name}
                                src={user.avatar}
                                className='w-full h-full object-cover'
                            />
                        ) : (
                            <i className="ri-user-fill text-gray-400 text-[70px] sm:text-[80px]"></i>
                        )
                    }
                </div>

                {/* Upload Button */}
                <form onSubmit={handleSubmit} className='w-full flex justify-center'>
                    <label htmlFor='uploadProfile' className='w-full'>
                        <div className='cursor-pointer bg-indigo-600 text-white text-center px-6 py-2 rounded-lg hover:bg-indigo-700 transition font-medium mb-2'>
                            {loading ? "Uploading..." : "Upload New Avatar"}
                        </div>
                        <input
                            onChange={handleUploadAvatarImage}
                            type='file'
                            id='uploadProfile'
                            className='hidden'
                            accept="image/*"
                        />
                    </label>
                </form>

                <p className='text-sm text-gray-500 mt-1 text-center'>
                    Max file size: 2MB. JPG, PNG only.
                </p>
            </div>
        </section>
    )
}

export default UserProfileAvatarEdit

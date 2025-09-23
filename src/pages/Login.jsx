import React, { useState } from 'react';
import { ToastContainer, toast  } from 'react-toastify';
import { Link, useNavigate } from "react-router-dom";

import Axios from '../utils/axios';
import SummaryApi from '../common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';
import fetchUserDetails from '../utils/fetchUserDetails';
import { useDispatch } from 'react-redux';
import { setUserDetails } from '../store/userSlice';

const Login = () => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate()

  const dispatch = useDispatch()

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validValue = Object.values(data).every(el => el)

     const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    // Axios POST request
    const response = await Axios({
      ...SummaryApi.login,
      data: data, // backend me ye data send hoga
    });

   

   

     // Success toast
   if (response.data.success) {
     toast.success(response.data.message, {
      position: "top-right",
      autoClose: 3000,
    });
    localStorage.setItem('accessToken',response.data.data.accessToken)
     localStorage.setItem(' refreshToken',response.data.data.refreshToken)
   

     const userDetails = await fetchUserDetails()
     dispatch(setUserDetails(userDetails.data))
     // Reset form after successful submit
    setData({
      email: "",
      password: "",
    });
     navigate("/")
   }
   

   


  } catch (error) {
    AxiosToastError(error); // Existing error handler
  }
};



  return (
    // <section className="min-h-screen bg flex items-center justify-center bg-gray-50 px-4">
    <section className="bg flex items-center justify-center bg-gray-50 px-4 py-10">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6">
        {/* Title */}
        <p className="text-2xl font-bold text-gray-800 text-center mb-6">
          Welcome to <span className="text-indigo-600">Satyam Store</span>
        </p>

        {/* Form */}
        <form className="grid gap-6"
        onSubmit={handleSubmit}>
   
          {/* Email */}
          <div className="grid gap-1">
            <label htmlFor="email" className="text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className="bg-blue-50 p-2.5 rounded border outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              name="email"
              value={data.email}
              onChange={handleChange}
            />
          </div>

          {/* Password */}
          <div className="grid gap-1">
            <label htmlFor="password" className="text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="Enter your password"
                className="bg-blue-50 p-2.5 rounded border outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full pr-10"
                name="password"
                value={data.password}
                onChange={handleChange}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
             {/* Forgot Password */}
            <div className="text-right mt-1">
              <Link
                to="/forgot-password"
                className="text-sm text-indigo-600 hover:text-indigo-800 font-medium transition-colors duration-200"
              >
                Forgot Password?
              </Link>
            </div>
          </div>

         
          {/* Submit Button */}
          <button
          disabled={!validValue}
            type="submit"
           className={`${
                          validValue 
                            ? "bg-indigo-600 hover:bg-indigo-700" 
                            : "bg-gray-500"
                        } w-full text-white font-semibold py-2.5 rounded shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-1 cursor-pointer`}
                        >
            Login
          </button>
        </form>

          <p className="text-center text-gray-700 mt-4">
  Don’t have an account?{" "}
  <Link 
    to="/register" 
    className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors duration-200"
  >
    Register
  </Link>
</p>


      </div>
      <ToastContainer />

    </section>
  );
};

export default Login;

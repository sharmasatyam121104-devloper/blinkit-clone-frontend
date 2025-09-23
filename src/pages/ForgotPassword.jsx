import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";

import Axios from "../utils/axios";
import SummaryApi from "../common/SummaryApi";
import AxiosToastError from "../utils/AxiosToastError";

const ForgotPassword = () => {
  // State to hold user input
  const [data, setData] = useState({
    email: "",
  });

  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Check if all fields are filled
  const validValue = Object.values(data).every((el) => el);

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Send API request
      const response = await Axios({
        ...SummaryApi.forgot_password,
        data: data, // Backend me email send hoga
      });

      console.log("response", response);

      // Navigate to OTP verification page with email state
      navigate("/verification-otp", {
        state: data,
      });

      // Reset form
      setData({
        email: "",
      });

      // ✅ FIX: Wrong toast message removed
      toast.success("OTP sent successfully!", {
        position: "top-right",
        autoClose: 3000,
      });
    } catch (error) {
      AxiosToastError(error); // Error handling utility
    }
  };

  return (
    <section className="bg flex items-center justify-center bg-gray-50 px-4 py-10">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6">
        {/* Title */}
        <p className="text-2xl font-bold text-gray-800 text-center mb-2">
          Forgot Password
        </p>
        <p className="text-sm text-gray-500 text-center mb-6">
          Enter your registered email and we’ll send you an OTP to reset your
          password.
        </p>

        {/* Form */}
        <form className="grid gap-6" onSubmit={handleSubmit}>
          {/* Email */}
          <div className="grid gap-1">
            <label
              htmlFor="email"
              className="text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className="bg-blue-50 p-2.5 rounded-lg border outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              name="email"
              value={data.email}
              onChange={handleChange}
            />
          </div>

          {/* Submit Button */}
          <button
            disabled={!validValue}
            type="submit"
            className={`${
              validValue
                ? "bg-indigo-600 hover:bg-indigo-700"
                : "bg-gray-400 cursor-not-allowed"
            } w-full text-white font-semibold py-2.5 rounded-lg shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-1`}
          >
            Send OTP
          </button>
        </form>

        {/* Bottom link */}
        <p className="text-center text-gray-700 mt-4">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors duration-200"
          >
            Login
          </Link>
        </p>
      </div>
      <ToastContainer />
    </section>
  );
};

export default ForgotPassword;

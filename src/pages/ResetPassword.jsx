import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Axios from "../utils/axios";
import SummaryApi from "../common/SummaryApi";
import AxiosToastError from "../utils/AxiosToastError";
import { toast, ToastContainer } from 'react-toastify';

const ResetPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [data , setData] = useState({
      email:"",
      newPassword:"",
      confirmPassword:""
  });

  // Show/hide password
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Check if all fields are filled
  const validValue = Object.values(data).every((el) => el);

  useEffect(()=>{
    // Agar email na mile location.state se, redirect to forgot-password
    if (!location?.state?.email) {
      navigate('/forgot-password', { replace: true });
    } else {
      setData(prev => ({
        ...prev,
        email: location.state.email
      }));
    }
  }, [location.state?.email, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (data.newPassword !== data.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    try {
      await Axios({
        ...SummaryApi.reset_password, // backend API to reset password
        data : data
      });

      toast.success("Password reset successfully!", {
        position: "top-right",
        autoClose: 3000
      });

      navigate("/login"); //  Only redirect to login page
    } catch (error) {
      AxiosToastError(error);
    }
  };

  return (
    <section className="bg flex items-center justify-center bg-gray-50 px-4 py-10">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6">
        <p className="text-2xl font-bold text-gray-800 text-center mb-2">
          Reset Password
        </p>
        <form className="grid gap-6" onSubmit={handleSubmit}>
          {/* New Password */}
          <div className="relative">
            <input
              type={showNew ? "text" : "password"}
              name="newPassword"
              placeholder="New Password"
              value={data.newPassword}
              onChange={handleChange}
              className="bg-blue-50 p-2.5 rounded-lg border w-full outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
            <button
              type="button"
              onClick={() => setShowNew(!showNew)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            >
              {showNew ? "🙈" : "👁️"}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <input
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={data.confirmPassword}
              onChange={handleChange}
              className="bg-blue-50 p-2.5 rounded-lg border w-full outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            >
              {showConfirm ? "🙈" : "👁️"}
            </button>
          </div>

          {/* Submit Button */}
          <button
            disabled={!validValue}
            type="submit"
            className={`${
              validValue ? "bg-indigo-600 hover:bg-indigo-700" : "bg-gray-400 cursor-not-allowed"
            } w-full text-white font-semibold py-2.5 rounded-lg shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-1`}
          >
            Reset Password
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

export default ResetPassword;

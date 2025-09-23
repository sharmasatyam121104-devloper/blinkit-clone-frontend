import React, { useEffect, useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { Link, useLocation, useNavigate } from "react-router-dom";

import Axios from "../utils/axios";
import SummaryApi from "../common/SummaryApi";
import AxiosToastError from "../utils/AxiosToastError";

const OtpVerification = () => {
  // 6 digit OTP ko store karne ke liye state
  const [data, setData] = useState(["", "", "", "", "", ""]);

  const navigate = useNavigate();
  const inputRef = useRef([]);
  const location = useLocation();

  // Email agar location.state se nahi mila toh redirect kar do
 useEffect(() => {
  // Sirf tab redirect karo jab email state me na ho
    console.log("location.state:", location.state); // check kya aa raha hai
  console.log("email in state:", location.state?.email);

  if ( !location.state?.email) {
    // direct access pe ya refresh pe
    console.log("Redirecting to forgot-password because email missing!");
    navigate("/forgot-password", { replace: true });
  }
}, [location.state, navigate]);


  // check karne ke liye ki sabhi boxes fill hain
  const validValue = data.every((el) => el);

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // API call for OTP verification
      const response = await Axios({
        ...SummaryApi.forgot_password_otp_verification,
        data: {
          otp: data.join(""), // array se string banayenge "123456"
          email: location.state?.email,
        },
      });

      console.log("response", response);

      // Reset OTP fields
      setData(["", "", "", "", "", ""]);

      // Success toast
      toast.success("OTP verified successfully!", {
        position: "top-right",
        autoClose: 3000,
      });

      // ✅ sirf email pass karna zaroori hai
      navigate("/reset-password", {
        state: {
          email: location.state?.email,
        },
      });
      console.log("response from OTP verification:", response);
    } catch (error) {
      AxiosToastError(error);
    }
    
  };

  return (
    <section className="bg flex items-center justify-center bg-gray-50 px-4 py-10">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6">
        {/* Title */}
        <p className="text-2xl font-bold text-gray-800 text-center mb-2">
          Enter OTP
        </p>
        <p className="text-sm text-gray-500 text-center mb-6">
          We have sent a 6-digit OTP to your registered email. Please enter it
          below.
        </p>

        {/* Form */}
        <form className="grid gap-6" onSubmit={handleSubmit}>
          {/* OTP Input Boxes */}
          <div className="grid gap-1">
            <label htmlFor="otp" className="text-sm font-medium text-gray-700">
              OTP Code:
            </label>
            <div className="flex gap-2 justify-center">
              {data.map((element, index) => {
                return (
                  <input
                    key={"otp" + index}
                    type="text"
                    value={data[index]}
                    ref={(ref) => {
                      inputRef.current[index] = ref;
                      return ref;
                    }}
                    onChange={(e) => {
                      const value = e.target.value;
                      const newData = [...data];
                      newData[index] = value.replace(/[^0-9]/g, ""); // ✅ sirf number allow
                      setData(newData);

                      // Forward move agar value dala gaya ho
                      if (value && index < 5) {
                        inputRef.current[index + 1].focus();
                      }
                    }}
                    onKeyDown={(e) => {
                      // Agar backspace press kiya aur current box empty hai toh pichle box pe jao
                      if (e.key === "Backspace" && !data[index] && index > 0) {
                        inputRef.current[index - 1].focus();
                      }
                    }}
                    maxLength={1}
                    className="bg-blue-50 p-3 text-center text-lg w-12 rounded border outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                );
              })}
            </div>
          </div>

          {/* Submit Button */}
          <button
            disabled={!validValue}
            type="submit"
            className={`${
              validValue
                ? "bg-indigo-600 hover:bg-indigo-700"
                : "bg-gray-400 cursor-not-allowed"
            } w-full text-white font-semibold py-2.5 rounded shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-1`}
          >
            Verify OTP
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

export default OtpVerification;

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import Axios from "../utils/axios";
import SummaryApi from "../common/SummaryApi";
import { logout } from "../store/userSlice";
import { toast } from "react-toastify";
import AxiosToastError from "../utils/AxiosToastError";

const UserMenu = ({ close }) => {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.logout,
      });
      if (response.data.success) {
        if (close) close();
        dispatch(logout());
        localStorage.clear();
        toast.success(response.data.message);
        navigate("/");
      }
    } catch (error) {
      AxiosToastError(error);
    }
  };
 const handleClose=()=>{
   if(close){
    close()
   }
 }
  return (
    <div
      className="
        bg-white shadow-lg rounded-xl border border-gray-200 overflow-hidden
        w-full h-screen sm:h-auto sm:max-w-md md:max-w-sm mx-auto
        flex flex-col
      "
    >
      {/* Header */}
      <div className="bg-indigo-600 text-white px-4 py-4 flex items-center gap-3">
        <i className="ri-user-line text-2xl"></i>
        <div className="flex-1">
          <p className="font-semibold text-lg truncate">{user.name || "Guest User"}</p>
          {/* flex row: email left, icon right */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-indigo-100 truncate">
              {user.email || user.mobile}
            </span>
            <Link onClick={handleClose} to={"/dashboard/profile"}>
              <i className="ri-external-link-fill text-white hover:text-amber-200 text-xl sm:text-2xl"></i>
            </Link>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 flex flex-col divide-y divide-gray-200 overflow-auto">
        <Link
        onClick={handleClose}
          to="/dashboard/myorders"
          className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 transition-colors duration-200"
        >
          <i className="ri-shopping-bag-line text-indigo-600 text-xl"></i>
          <span className="text-gray-700 font-medium">My Orders</span>
        </Link>

        <Link
        onClick={handleClose}
          to="/dashboard/address"
          className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 transition-colors duration-200"
        >
          <i className="ri-map-pin-line text-indigo-600 text-xl"></i>
          <span className="text-gray-700 font-medium">Saved Addresses</span>
        </Link>

        <Link
        onClick={handleClose}
          to="/dashboard/profile"
          className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 transition-colors duration-200"
        >
          <i className="ri-settings-3-line text-indigo-600 text-xl"></i>
          <span className="text-gray-700 font-medium">Account Settings</span>
        </Link>

        <div
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 transition-colors duration-200 cursor-pointer"
        >
          <i className="ri-logout-box-line text-red-600 text-xl"></i>
          <span className="text-gray-700 font-medium">Logout</span>
        </div>
      </div>
    </div>
  );
};

export default UserMenu;

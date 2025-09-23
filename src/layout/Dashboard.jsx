import React from "react";
import UserMenu from "../components/UserMenu";
import { Outlet } from "react-router-dom";

const AccountLayout = () => {
  return (
   <section className="bg-white min-h-fit flex items-start ">
  <div className="container mx-auto p-4 flex flex-col md:flex-row gap-4 overflow-y-auto">

    {/* Left - User Menu */}
    <div className="w-full md:w-1/4 bg-amber-400 p-4 rounded-lg shadow-md hidden lg:block">
      <UserMenu />
    </div>

    {/* Right - Content Display */}
    <div className="w-full md:w-3/4 bg-red-50 p-4 rounded-lg shadow-inner min-h-[300px] ">
      <Outlet/>
    </div>

  </div>
</section>

  );
};

export default AccountLayout;

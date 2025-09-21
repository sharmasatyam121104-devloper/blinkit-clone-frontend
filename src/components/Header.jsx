import React from "react";
// import logo from "../assets/del.png";
import Search from "./Search";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="lg:h-20 h-38 lg:shadow-lg sticky top-0 flex bg-amber-400 flex-col justify-center">
      <div className="container mx-auto items-center  flex px-2 justify-between">
        {/* logo */}
        <div className="h-20 flex items-center justify-center ">
          <Link
            to={"/"}
            className="relative flex flex-col items-center justify-center leading-tight"
          >
            {/* Background shape */}

            {/* Text */}
            <p className="text-3xl font-extrabold text-indigo-700 tracking-wide font-serif ">
              Satyam
            </p>
            <p className="text-lg font-semibold text-gray-600 uppercase tracking-[0.25em] font-sans ">
              Store
            </p>
          </Link>
        </div>
        {/* search */}
        <div className="hidden lg:block">
          <Search />
        </div>
        {/* login and my cart */}
        <div className="">
          <div className="lg:hidden block">
            <button className="text-neutral-500">
              <i className="ri-account-circle-fill text-6xl "></i>
            </button>
          </div>
          <div className="hidden lg:block">Login and my cart</div>
        </div>
      </div>
        <div className="container mx-auto px-2 mt-2 lg:hidden">
          <Search/>
        </div>
    </header>
  );
};

export default Header;

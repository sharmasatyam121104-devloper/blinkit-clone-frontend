import React, { useState } from "react";
import Search from "./Search";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";   // ✅ add this import
import useMobile from "../hooks/useMobile";
import Usermenu from "./Usermenu";

const Header = () => {
  const [isMobile] = useMobile();
  const location = useLocation();
  const navigate = useNavigate();
  const isSearchPage = location.pathname === "/search";
  
  const user = useSelector( (state) => state.user); //

  const [openUserMenu,setOpenUserMenu] = useState(false)

  const redirectToLoginPage = () => {
    navigate("/login");
  };

  const handleCloseUserMenu=()=>{
   
    setOpenUserMenu(false)
  }

  const handleMobileUser = ()=>{
     if(!user._id){
      navigate('/login')
      return
     }

     navigate('/user')
  }

  return (
    <header className="lg:h-20 h-38 lg:shadow-lg sticky top-0 flex flex-col justify-center bg-white">
      {!(isSearchPage && isMobile) && (
        <div className="container mx-auto items-center flex px-2 justify-between">
          {/* logo */}
          <div className="h-20 flex items-center justify-center">
            <Link
              to={"/"}
              className="relative flex flex-col items-center justify-center leading-tight"
            >
              {/* Background shape */}

              {/* Text */}
              <p className="text-3xl font-extrabold text-indigo-700 tracking-wide font-serif">
                Satyam
              </p>
              <p className="text-lg font-semibold text-gray-600 uppercase tracking-[0.25em] font-sans">
                Store
              </p>
            </Link>
          </div>

          {/* search */}
          <div className="hidden lg:block">
            <Search />
          </div>

          {/* login and my cart */}
          <div>

            {/* user icons only for mobile display */}
            <div className="lg:hidden block">
              <button className="text-neutral-500" onClick={handleMobileUser}>
                <i className="ri-account-circle-fill text-6xl"></i>
              </button>
            </div>
               {/* user icons only for laptop display */}
            <div className="hidden lg:flex items-center gap-10">
  {user?._id ? (
    <div className="relative">
      {/* Clickable account button */}
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => setOpenUserMenu(!openUserMenu)}
      >
        <p>Account</p>
        <i className={`ri-arrow-${openUserMenu ? "up" : "down"}-s-fill mt-1 text-2xl`}></i>
      </div>

      {/* Dropdown menu */}
      {openUserMenu && (
        <div className="absolute right-0 top-14">
          <div className="bg-white lg:shadow-lg rounded p-4 min-w-52">
            <Usermenu close={handleCloseUserMenu} />
          </div>
        </div>
      )}
    </div>
  ) : (
    <button
      onClick={redirectToLoginPage}
      className="text-lg font-semibold cursor-pointer bg-indigo-600 p-3 rounded-lg text-white"
    >
      Login
    </button>
  )}

  {/* MyCart button */}
  <button className="flex items-center gap-2 bg-green-500 p-2 px-2 rounded cursor-pointer hover:bg-green-700 text-white">
    <div className="animate-bounce">
      <i className="ri-shopping-cart-line text-2xl py-1"></i>
    </div>
    <div className="semi-bold">
      <p>MyCart</p>
    </div>
  </button>
</div>

          </div>
        </div>
      )}

      <div className="container mx-auto px-2 mt-2 lg:hidden">
        <Search />
      </div>
       
    </header>
  );
};

export default Header;

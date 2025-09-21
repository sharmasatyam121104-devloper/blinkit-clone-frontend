import React from "react";
// import logo from "../assets/del.png";
import Search from "./Search";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useMobile from "../hooks/useMobile";

const Header = () => {
  const [isMobile] = useMobile();
  const location = useLocation();
  const navigate = useNavigate()
  const isSearchPage = location.pathname === "/search";

  const redirectToLoginPage = ()=>{
          navigate("/login")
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
              <button className="text-neutral-500">
                <i className="ri-account-circle-fill text-6xl"></i>
              </button>
            </div>
               {/* user icons only for laptop display */}
            <div className="hidden lg:flex items-center gap-10">
              <button onClick={redirectToLoginPage}
              className="text-lg font-semibold cursor-pointer bg-indigo-600 p-3 rounded-lg text-white"
              >
              Login
              </button>
              <button className="flex items-center gap-2 bg-green-500 p-2 px-2 rounded cursor-pointer hover:bg-green-700 text-white">
                {/* add to cart icon */}
                <div className="animate-bounce">
                  <i class="ri-shopping-cart-line text-2xl  py-1"></i>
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

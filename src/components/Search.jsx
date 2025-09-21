import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";

const Search = () => {

    const navigate = useNavigate()
    const location = useLocation()
    const [isSearchPage,setIsSerachPage] = useState(false)

    useEffect(()=>{
       const isSearch = location.pathname === '/search'
       setIsSerachPage(isSearch)
    },[location])


    const redirectToSearchPage = ()=>{
          navigate('/search')
    }

  return (
   <div className="w-full min-w-[300px] lg:min-w-[420px] h-11 lg:h-12  rounded-lg shadow overflow-hidden flex items-center text-neutral-500 bg-slate-50 
                border border-gray-300 focus-within:border-indigo-500 group transition-colors">
  
  <button className="flex justify-center items-center h-full p-3 text-neutral-500 group-focus-within:text-indigo-500 transition-colors">
        <i className="ri-search-line text-xl"></i>
      </button>
      <div className="w-full">
        {
           !isSearchPage? (
            //not in serach page
              <div className="text-[18px] w-full"
      onClick={redirectToSearchPage}
      >
        <TypeAnimation
          sequence={[
            // Same substring at the start will only be typed out once, initially
            'Search "milk"',
            1000,
            'Search "bread"',
            1000,
            'Search "butter"',
            1000,
            'Search "eggs"',
            1000,
            'Search "rice"',
            1000,
            'Search "wheat"',
            1000,
            'Search "chicken"',
            1000,
            'Search "fish"',
            1000,
            'Search "oil"',
            1000,
            'Search "salt"',
            1000,
          ]}
          wrapper="span"
          speed={50}
          repeat={Infinity}
        />
      </div>
           ) : (
             // whein i was on serch page
            <div className="w-full p-1">
                 <input type="text"
             placeholder="Search for atta dal more.."
             className="bg-transparent w-full h-10 outline-none focus:ring-0 focus:border-transparent"
             />
            </div>
           )
        }
      </div>
    
    </div>
  );
};

export default Search;

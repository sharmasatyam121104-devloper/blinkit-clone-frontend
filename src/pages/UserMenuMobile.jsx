import React from 'react';
import UserMenu from '../components/Usermenu';
import { useNavigate } from 'react-router-dom';

const UserMenuMobile = () => {
    const navigate = useNavigate()
  return (
     <section className="bg-white shadow-lg rounded-xl md:hidden ">
      <div className="container mx-auto p-4">
        <button onClick={()=>navigate('/')} className='m-2 mb-4 ml-85 text-red-600'>
            <i className="ri-close-circle-fill text-5xl"></i>
        </button>
        <div className="bg-gray-50 rounded-lg shadow-inner p-3">
          <UserMenu  />
        </div>
      </div>
    </section>
  );
}

export default UserMenuMobile;

import React from 'react';



const Footer = () => {
  return (
    <footer className='border-t '>
        <div className='container mx-auto p-4 text-center flex flex-col lg:flex-row lg:justify-between gap-2'>
            <p>© All Rights Reserved 2025</p>

            <div className='flex items-center gap-4 justify-center text-2xl'>
                <a href="" className='hover:text-indigo-600'>
                    <i className="ri-facebook-circle-fill"></i>
                    </a>
                <a href="" className='hover:text-red-500' >
                    <i className="ri-instagram-fill"></i>
                    </a>

                <a href="" className='hover:text-indigo-600'>
                    <i className="ri-linkedin-box-fill"></i>
                    </a>    
            </div>
        </div>
    </footer>
  );
}

export default Footer;

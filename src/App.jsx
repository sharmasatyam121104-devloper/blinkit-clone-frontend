import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
/* remix icon */
import 'remixicon/fonts/remixicon.css'
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import fetchUserDetails from './utils/fetchUserDetails';
import { setUserDetails } from './store/userSlice';
import { useDispatch } from 'react-redux';


const App = () => {

  const dispatch = useDispatch()

  const fetchuser = async()=>{
   const userData = await fetchUserDetails()
   dispatch(setUserDetails(userData.data))
   
  }

  useEffect(()=>{
        fetchuser()
  })

  return (
   <>
     
    <Header/>
   
    <main className='min-h-[80vh]'>
     
      <Outlet/>
    </main>
    <Footer/>
   </>
  );
}

export default App;

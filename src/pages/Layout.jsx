import React from 'react'
import { assets } from '../assets/assets.js'
import { useAdminAppContext } from '../appContext/AddminContext.jsx'
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';

const Layout = () => {

  const { navigate, isLoggedIn, setIsLoggedIn } = useAdminAppContext();

  const checkLogin = () => {
    navigate('/login')
  }

  return (
    <>
      <div className='flex justify-between px-4 py-2'>
        <img onClick={()=> navigate('/')} src={assets.logo} alt="" className='w-32 sm:w-40 cursor-pointer' />
        <button onClick={()=> checkLogin()} className='py-2 px-6 bg-blue-600 hover:scale-x-105 active:scale-x-100 transition-all duration-75 text-white font-semibold rounded-full text-sm cursor-pointer'>
          Logout
        </button>
      </div>
      <div className='flex h-[calc(100vh-70px)] border border-gray-300'>
        <Sidebar/>
        <Outlet />
      </div>
    </>
  )
}

export default Layout

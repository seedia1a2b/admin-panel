import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets.js'

const Sidebar = () => {
  return (
    <div>
      <NavLink end={true} to={'/'} className={({isActive})=> `flex items-center gap-3 py-3.5 px-3 md:px-8 md:min-w-64 cursor-pointer ${isActive && "bg-blue-400/10 border-r-4 border-blue-800/80"}`}>
        <img src={assets.home_icon} alt=""  className='w-5 min-w-4'/>
        <p className='hidden text-sm md:inline-block'>Darshboard</p>
      </NavLink>
      <NavLink to={'/addblog'} className={(isActive)=> `flex items-center gap-3 py-3.5 px-3 md:px-8 md:min-w-64 cursor-pointer ${isActive && "bg-blue-800/10 border-r-4 border-blue-700/80"}`}>
        <img src={assets.add_icon} alt=""  className='w-5 min-w-4'/>
        <p className='hidden text-sm md:inline-block'>Add blog</p>
      </NavLink>
      <NavLink to={'/listblog'} className={(isActive)=> `flex items-center gap-3 py-3.5 px-3 md:px-8 md:min-w-64 cursor-pointer ${isActive && "bg-blue-800/10 border-r-4 border-blue-700/80"}`}>
        <img src={assets.list_icon} alt=""  className='w-5 min-w-4'/>
        <p className='hidden text-sm md:inline-block'>List Blog</p>
      </NavLink>
      <NavLink to={'/comments'} className={(isActive)=> `flex items-center gap-3 py-3.5 px-3 md:px-8 md:min-w-64 cursor-pointer ${isActive && "bg-blue-800/10 border-r-4 border-blue-700/80"}`}>
        <img src={assets.comment_icon} alt=""  className='w-5 min-w-4'/>
        <p className='hidden text-sm md:inline-block'>Comments</p>
      </NavLink>
    </div>
  )
}

export default Sidebar

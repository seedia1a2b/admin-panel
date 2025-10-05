import React, { useState } from 'react'

const Login = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleForm = (e) => {
    e.preventDefault()
    console.log(email, password)
  }
  return (
    <div className='flex items-center justify-center h-screen'>
      <div className='w-full max-w-sm p-6 max-md:m-6 border border-blue-600/30 shadow-xl shadow-blue-500/15 rounded-lg'>
        <div className='flex flex-col items-center justify-center'>
          <div className='w-full py-6 text-center'>
            <h1 className='text-2xl sm:text-3xl font-bold'><span className='text-blue-700'>Admin</span> Login</h1>
            <p className='text-sm font-light text-center'>Enter your login credentials to access the admin panel</p>
          </div>
          <form className='w-full' onSubmit={handleForm}>
            <div className="flex flex-col md:flex-row w-full mb-4 gap-2">
              <label className='mb-2 flex-1/3 md:text-end md:text-lg'>Email</label>
              <input onChange={(e)=> setEmail(e.target.value)} type="email" required placeholder='Enter email' className='flex-2/3 w-full outline-0 border border-gray-300 rounded-sm py-2 px-4' />
            </div>
            <div className="flex flex-col md:flex-row gap-2">
              <label className='mb-2 flex-1/3 items-center md:text-end md:text-lg'>Password</label>
              <input onChange={(e)=> setPassword(e.target.value)} type="password" required placeholder='Enter password' className='flex-2/3 outline-0 border border-gray-300 rounded-sm py-2 px-4' />
            </div>
            <div className='flex items-center justify-center pt-4'>
              <button type='submit' className='py-1.5 px-10 rounded-lg bg-blue-700 font-semibold text-white cursor-pointer '>Login</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login

import React, { createContext, useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const appContent = createContext();

const AddminContext = ({children}) => {
  const navigate = useNavigate()
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const value = {
    navigate,
    isLoggedIn, setIsLoggedIn
  }
  return (
    <appContent.Provider value={value}>
      {children}
    </appContent.Provider>
  )
}

export default AddminContext

export const useAdminAppContext = () => {
  return useContext(appContent)
}

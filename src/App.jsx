import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './pages/Layout'
import Darshboard from './pages/Darshboard'
import AddBlog from './pages/AddBlog'
import ListBlog from './pages/ListBlog'
import Login from './pages/Login'
import Comment from './pages/Comment'
import { useAdminAppContext } from './appContext/AddminContext'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={true ? <Layout /> : <Login />}>
          <Route index element={<Darshboard />}/>
          <Route path='/addblog' element={<AddBlog />}/>
          <Route path='/listblog' element={<ListBlog />} />
          <Route path='/comments' element={<Comment />} />
          <Route path='/Login' element={<Login />}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App

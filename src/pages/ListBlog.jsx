import React, { useEffect, useState } from 'react'
import { assets, blog_data } from '../assets/assets.js'
import CommentTableData from '../components/CommentTableData.jsx'

const ListBlog = () => {

  const [blog, setBlog] = useState([])

  const fetchBlog = () => {
    setBlog(blog_data)
  }

  useEffect(()=> {
    fetchBlog()
  },[])

  return (
    <div className='pt-15 px-4 bg-blue-50/50 w-full'>
        <div className='flex items-center gap-2'>
          <img className='w-5' src={assets.list_icon} alt="" />
          <p>Latest Blogs</p>
        </div>
        <div className='relative h-4/5 max-w-4xl overflow-x-auto shadow rounded-lg scrollbar-hide bg-white mt-5'>
          <table className='w-full text-sm text-gray-500 text-left uppercase'>
            <thead>
              <tr className='text-gray-600'>
                <th scope='col' className='px-2 py-3 xl:px-6'>#</th>
                <th scope='col' className='px-2 py-3'>BLOG TITLE</th>
                <th scope='col' className='px-2 py-3 max-sm:hidden'>DATE</th>
                <th scope='col' className='px-2 py-3 max-sm:hidden'>STATUS</th>
                <th scope='col' className='px-2 py-3'>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {
                blog &&
                blog.map((blogItem, index) => (
                  <CommentTableData key={blogItem.id} blog={blogItem} index={index + 1} fetchBlog={fetchBlog}/>
                ) )
              }
            </tbody>
          </table>
        </div>

      </div>
  )
}

export default ListBlog

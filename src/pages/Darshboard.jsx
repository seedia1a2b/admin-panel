import React, { useEffect, useState } from 'react'
import { assets, blog_data, dashboard_data } from '../assets/assets.js'
import CommentTableData from '../components/CommentTableData';

const Darshboard = () => {


  const [darshboardData, setDarshboardData] = useState({
    blogs: 14,
    comments:12,
    drafts:4
  })

  const [blog, setBlog] = useState([]);

  const fetchDarshboardData = async () => {
    setDarshboardData(dashboard_data)
  }



  useEffect(()=> {
    fetchDarshboardData()
    setBlog(darshboardData.recentBlogs);
  },[])

  return (
    <div className='p-4 md:p-10 bg-blue-50/50 overflow-y-scroll w-full'>
      <div className='flex items-center justify-start gap-4 flex-wrap'>
        <div className='flex items-center justify-center px-8 py-4 gap-x-4 bg-white shadow-xl shadow-white-200/50 rounded-lg hover:scale-105 duration-200 cursor-pointer'>
          <img className='w-12' src={assets.dashboard_icon_1} alt="" />
          <div>
            <p>{darshboardData.blogs}</p>
            <p>Blogs</p>
          </div>
        </div>
        <div className='flex items-center justify-center px-8 py-4 gap-x-4 bg-white shadow-xl shadow-white-200/50 rounded-lg hover:scale-105 duration-200 cursor-pointer'>
          <img className='w-12' src={assets.dashboard_icon_2} alt="" />
          <div>
            <p>{darshboardData.comments}</p>
            <p>Comments</p>
          </div>
        </div>
        <div className='flex items-center justify-center px-8 py-4 gap-x-4 bg-white shadow-xl shadow-white-200/50 rounded-lg hover:scale-105 duration-200 cursor-pointer'>
          <img className='w-12' src={assets.dashboard_icon_3} alt="" />
          <div>
            <p>{darshboardData.drafts}</p>
            <p>Drafts</p>
          </div>
        </div>
      </div>

      {/* {the table to display the table } */}
      <div className='mt-15'>
        <div className='flex items-center gap-2'>
          <img className='w-5' src={assets.list_icon} alt="" />
          <p>Latest Blogs</p>
        </div>
        <div className='relative max-w-4xl overflow-x-auto shadow-xl rounded-lg scrollbar-hide bg-white mt-5 '>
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
                darshboardData.recentBlogs &&
                darshboardData.recentBlogs.map((blogItem, index) => (
                  <CommentTableData key={blogItem.id} blog={blogItem} index={index + 1} fetchBlog={fetchDarshboardData}/>
                ) )
              }
            </tbody>
          </table>
        </div>

      </div>
    </div>
  )
}

export default Darshboard

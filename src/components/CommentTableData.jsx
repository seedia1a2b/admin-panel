import React from 'react'

const CommentTableData = ({id, blog, fetchBlog, index}) => {

  const {title, createdAt} = blog;
  const blogDate = new Date(createdAt).toLocaleString();
  return (
    <tr>
      <td className='py-2 px-4 border-y text-gray-600 text-xs border-gray-300'>{index}</td>
      <td className='py-2 px-4 border-y text-gray-600 text-xs border-gray-300'>{title}</td>
      <td className='py-2 px-4 border-y text-gray-600 text-xs border-gray-300 max-sm:hidden'>{blogDate}</td>
      <td className={`py-2 px-4 border-y text-gray-600 text-xs border-gray-300 max-sm:hidden ${blog.isPublished ? 'text-green-700': 'text-red-400'}`}>{blog.isPublished ? 'published' : 'UnPublished'}</td>
      <td className='py-2 px-4 border-y text-gray-600 text-xs border-gray-300 flex flex-nowrap'>
        <button className='py-1 px-2 border cursor-pointer rounded-sm hover:scale-105 active:scale-100 ease-in'>{blog.isPublished ? 'Unpublish' : 'publish'}</button>
        <p className='size-6 rounded-full bg-red-200 cursor-pointer text-center text-xs border border-red-400 items-center justify-center flex ml-2 hover:-rotate-10 active:rotate-10'>X</p>
      </td>
    </tr>
  )
}

export default CommentTableData

import React from 'react'
import { assets } from '../assets/assets';

const CommentTableBody = ({comment}) => {
  const blog = comment.blog;
  const date = new Date(comment.createdAt).toLocaleString()

  return (
    <tr className='border-y border-gray-300 text-sm max-sm:text-xs '>
      <td className='py-2 px-4 '>
        <p>Blog: <span className='text-gray-600'>{blog.title}</span></p>
        <div className='mt-2'>
          <p>Name: <span className='text-gray-600'>{comment.name}</span></p>
          <p>Comment: <span className='text-gray-600'>{comment.content}</span></p>
        </div>
      </td>
      <td className='py-2 px-4 max-sm:hidden'>{date}</td>
      <td className='py-2 px-4 '>
        <div className='flex items-center gap-2 size-4'>
          <img src={assets.tick_icon} alt="" />
          <img className='size-4 hover:scale-105 active:scale-100 duration-150 ease-in-out cursor-pointer' src={assets.bin_icon} alt="" />
        </div>
      </td>
    </tr>
  )
}

export default CommentTableBody

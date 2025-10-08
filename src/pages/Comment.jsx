import React, { useEffect, useState } from 'react'
import { comments_data } from '../assets/assets.js';
import CommentTableBody from '../components/CommentTableBody';

const Comment = () => {
  const [comment, setComment] = useState([]);

  const fetchComment = () => {
    setComment(comments_data)
  }

  useEffect(()=> {
    fetchComment()
  },[])

  return (
    <div className='w-full bg-blue-50/50 pt-10 px-4'>
      <p>Comments</p>
      <div className='bg-white max-w-4xl overflow-hidden h-4/5 overflow-y-scroll  mt-2 rounded-lg '>
        <table className='w-full rounded-lg'>
          <thead>
            <tr className=''>
              <td className='text-xs text-start py-4 px-4 font-semibold'>BLOG TITLE & COMMENT</td>
              <td className='text-xs text-start py-4 px-4 font-semibold max-sm:hidden'>DATE</td>
              <td className='text-xs text-start py-4 px-4 font-semibold'>ACTION</td>
            </tr>
          </thead>
          <tbody>
            {
              comment && comment.map((comment, index)=> (
                <CommentTableBody comment={comment} key={index}/>
              ))
              
            }
          </tbody>
        </table>

      </div>
      
    </div>
  )
}

export default Comment

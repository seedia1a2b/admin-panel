import React, { useState } from 'react'
import { assets } from '../assets/assets'

const AddBlog = () => {

  const [image, setImage] = useState('')
  const [blogTitle, setBlogTitle] = useState('')
  const [subTitle, setSubtitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategoy] = useState('')
  const [Publish, setPublish] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(blogTitle, subTitle, description, category,Publish )
  }

  return (
    <div className='bg-blue-50/50 w-full py-10 px-4 sm:px-6'>
      <form onSubmit={handleSubmit} className='bg-white p-4 rounded-lg border border-gray-200 flex flex-col gap-2 h-[95%] overflow-y-scroll'>
        <div>
          <p className='text-gray-800'>Upload blog</p>
          <img className='size-25 md:size-30' src={assets.upload_area} alt="" />
        </div>
        {/* blog title section */}
        <div className='flex flex-col gap-2'>
          <p className='text-gray-800'>Blog title</p>
          <input onChange={(e)=> setBlogTitle(e.target.value)} className='border border-gray-400 rounded-sm max-w-sm px-2 py-2 text-sm outline-0' type="text" required placeholder='Type here'/>
        </div>
        <div className='flex flex-col gap-2'>
          <p className='text-gray-800'>Sub title</p>
          <input onChange={(e)=> setSubtitle(e.target.value)} className='border border-gray-400 rounded-sm max-w-sm px-2 py-2 text-sm outline-0' type="text" required placeholder='Type here'/>
        </div>
        <div className='flex flex-col gap-2'>
          <p className='text-gray-800'>Blog Description</p>
          <textarea onChange={(e)=> setDescription(e.target.value)} required name="description" id="des" rows={8} className='w-sm border border-gray-400 rounded-sm outline-0 p-2' placeholder='Enter blog desc....'></textarea>
        </div>
        <div className='flex flex-col gap-4'>
          <p>Blog category</p>
          <select onChange={(e)=> setCategoy(e.target.value)} className='border text-gray-600 outline-0 cursor-pointer self-start py-1.5 px-2 rounded-sm' name="category" id="blog-category">
            <option defaultValue={'start up'} value="start Up">Start Up</option>
            <option value="technology">Technology</option>
            <option value="lifestyle">Lifestyle</option>
            <option value="finance">Finance</option>
          </select>
          <div className='flex gap-2 items-center'>
            <p>Publish Now</p>
            <input onChange={()=> setPublish(prev=> prev ? !prev: prev)} className='cursor-pointer' type="checkbox" />
          </div>
        </div>

        <button type='submit' className='bg-blue-700 hover:scale-105 active:100 duration-100 rounded-sm cursor-pointer text-white text-sm py-2 px-6 md:px-8 self-start'>Add Blog</button>

      </form>
    </div>
  )
}

export default AddBlog

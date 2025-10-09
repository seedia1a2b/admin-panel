import React, { useEffect, useRef, useState } from 'react'
import { assets, blogCategories } from '../assets/assets'
import Quill from 'quill'

const AddBlog = () => {

  const editorRef = useRef(null)
  const quillRef = useRef(null);

  const [image, setImage] = useState('')
  const [blogTitle, setBlogTitle] = useState('')
  const [subTitle, setSubtitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategoy] = useState('')
  const [publish, setPublish] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(blogTitle, subTitle, description, category,publish )
  }

  const generateContent = async () => {
    alert('Generating blog description...')
  }

  useEffect(()=> {
    //initiate quill only once
    if(!quillRef.current && editorRef.current){
      quillRef.current = new Quill(editorRef.current, {theme:'snow'})
    }
  },[])


  useEffect(()=>{
    console.log(image)
  },[image])

  return (
    <div className='bg-blue-50/50 w-full py-10 px-4 sm:px-6'>
      <form onSubmit={handleSubmit} className='bg-white p-4 rounded-lg border border-gray-200 max-w-4xl flex flex-col gap-2 overflow-y-scroll overflow-hidden h-[98%]'>
        <label htmlFor='image' className='cursor-pointer'>
          <p className='text-gray-800'>Upload blog</p>
          <img className={`${! image && 'size-16 object-contain object-left'} max-h-50 min-w-55 rounded-sm mt-2`} src={image ? URL.createObjectURL(image) : assets.upload_area} alt="" />
          <input onChange={(e)=> setImage(e.target.files[0])} id='image' hidden type="file" />
        </label>
        {/* blog title section */}
        <div className='flex flex-col gap-2'>
          <p className='text-gray-800'>Blog title</p>
          <input onChange={(e)=> setBlogTitle(e.target.value)} className='border border-gray-400 rounded-sm max-w-sm px-2 py-2 text-sm outline-0' type="text" required placeholder='Type here'/>
        </div>
        <div className='flex flex-col gap-2'>
          <p className='text-gray-800'>Sub title</p>
          <input onChange={(e)=> setSubtitle(e.target.value)} className='border border-gray-400 rounded-sm max-w-sm px-2 py-2 text-sm outline-0' type="text" required placeholder='Type here'/>
        </div>
        <p className='text-gray-800'>Blog Description</p>
        <div className='flex flex-col max-w-sm min-h-50 md:min-h-60 h-74 relative'>
          <div className='border h-full border-gray-300 rounded-b-lg' ref={editorRef}></div>
          <button onClick={()=> generateContent()} className='absolute bottom-2 cursor-pointer hover:scale-105 active:rotate-1 duration-100 right-2 bg-gradient-to-tr from-blue-400 to-blue-900 text-white font-semibold py-2 px-4 rounded-full text-sm'>Genetrate with AI</button>
          
        </div>
        <div className='flex flex-col gap-4'>
          <p>Blog category</p>
          <select onChange={(e)=> setCategoy(e.target.value)} className='border text-gray-600 z-0 outline-0 cursor-pointer self-start py-1.5 px-2 rounded-sm' name="category" id="blog-category">
            {
              blogCategories.map((item, index) => (
                <option value={item} key={index}>{item}</option>
              ))
            }
            <option defaultValue={'start up'} value="start Up">Start Up</option>
        
          </select>
          <div className='flex gap-2 items-center'>
            <p>Publish Now</p>
            <input onChange={(e)=> setPublish(!publish)} className='cursor-pointer' checked={publish} type="checkbox" />
          </div>
        </div>

        <button type='submit' className='bg-blue-700 hover:scale-105 active:100 duration-100 rounded-sm cursor-pointer text-white text-sm py-2 px-6 md:px-8 self-start'>Add Blog</button>

      </form>
    </div>
  )
}

export default AddBlog

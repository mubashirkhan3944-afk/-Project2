import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import { Aperture } from 'lucide-react';

const Create = () => {

    const [post, setpost] = useState('');
    const [caption, setcaption] = useState('')

    const navigate=useNavigate();

    async function formHandle(e){
        e.preventDefault();

        axios.post('http://localhost:3000/api/post/create-post',{post,caption})
        .then(()=>{
            navigate('/');
        })
    }

  return (
      <div className='w-screen h-screen bg-blue-950'>
          <form className='absolute top-0 left-0 h-250 w-150 bg-blue-400 rounded-3xl translate-x-[38vw] translate-y-[12vh] flex flex-col'
              onSubmit={formHandle}>
              <div className='flex flex-col justify-center items-center gap-8 w-full '>
                  <Aperture size={150} strokeWidth={1.25} />
                  <h1 className='text-6xl font-serif font-semibold'>INSTAGRAM</h1>
              </div>
              <div className='flex flex-col gap-10 text-4xl pl-10 mt-30 w-[80%] items-center'>
                  <input type="file" className='h-20 outline-none border rounded-2xl p-10 w-120'
                      onChange={(e) => {
                          setpost(e.target.value)
                      }} value={post} />
                  <input type="text" placeholder='Caption' className='h-20 outline-none border rounded-2xl p-10'
                      onChange={(e) => {
                          setcaption(e.target.value)
                      }} value={caption} />
              </div>
              <div className='flex justify-center'>
                  <button className='text-6xl font-bold mt-60 bg-blue-100 p-8 rounded-4xl font-serif'>Upload</button>
              </div>
          </form>
    </div>
  )
}

export default Create
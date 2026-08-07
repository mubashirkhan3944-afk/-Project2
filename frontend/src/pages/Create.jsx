import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import { Aperture } from 'lucide-react';
import Navbar from '../components/Navbar';

const Create = () => {

    const [post, setpost] = useState(null);
    const [caption, setcaption] = useState('')
    const [errormsg, seterrormsg] = useState('')

    const navigate=useNavigate();
    const token = localStorage.getItem('token');

    async function formHandle(e){
        e.preventDefault();


        const formdata = new FormData();
        formdata.append('post',post);
        formdata.append('caption',caption)

        const response = await axios.post('http://localhost:3000/api/post/create-post',formdata,{withCredentials:true})
        .then(()=>{
            navigate('/')
        })
        .catch((error)=>{
            seterrormsg(error.response.data.message);
        })
    }

  return (
      <div className='w-screen h-screen bg-blue-900'>
          <form className='absolute top-0 left-0 h-250 w-150 bg-blue-400 rounded-3xl translate-x-[38vw] translate-y-[8vh] flex flex-col'
              onSubmit={formHandle}>
              <div className='flex flex-col justify-center items-center gap-8 w-full '>
                  <Aperture size={150} strokeWidth={1.25} />
                  <h1 className='text-6xl font-serif font-semibold'>INSTAGRAM</h1>
              </div>
              <div className='flex flex-col gap-10 text-4xl pl-10 mt-30 w-[80%] items-center'>
                  <input type="file" className='h-20 outline-none border rounded-2xl p-10 w-120'
                      onChange={(e) => {
                          setpost(e.target.files[0])
                      }} />
                  <input type="text" placeholder='Caption' className='h-20 outline-none border rounded-2xl p-10'
                      onChange={(e) => {
                          setcaption(e.target.value)
                      }} value={caption} />
              </div>
              <div className='flex justify-center'>
                  <button className='text-6xl font-bold mt-60 bg-blue-100 p-8 rounded-4xl font-serif'>Upload</button>
              </div>
          </form>
          <div className='absolute text-4xl text-red-500 flex justify-center w-screen mt-10'>{errormsg}</div>
          <Navbar/>
    </div>
  )
}

export default Create
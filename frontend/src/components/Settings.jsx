import React from 'react'
import Navbar from './Navbar'
import { ArrowRightCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Settings = () => {
    const navigate=useNavigate();
  return (
      <div className='w-screen h-screen bg-blue-900 flex justify-center items-center'>
        <div className='relative h-150 w-100 bg-blue-500 rounded-3xl p-10 text-3xl justify-center items-center text-white flex flex-col gap-15 font-semibold'>
            <ArrowRightCircle className='absolute top-8 right-8 stroke-2 size-10 hover:stroke-gray-500' onClick={()=>{
                navigate('/profile');
            }}/>
            <div className='bg-blue-400 p-10 rounded-3xl hover:text-gray-300 cursor-default'
            onClick={()=>{
                navigate('/logout')
            }}>LOGOUT</div>
            <div className='bg-blue-400 p-10 rounded-3xl hover:text-gray-300 cursor-default'
            onClick={()=>{
                navigate('/delete-post')
            }}>DELETE POST</div>
        </div>
        <Navbar/>
    </div>
  )
}

export default Settings
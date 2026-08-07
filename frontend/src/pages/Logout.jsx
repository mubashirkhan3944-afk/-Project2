import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { ArrowRightCircle } from 'lucide-react'
const Logout = () => {

    const navigate=useNavigate();

    async function logoutUser(){

      const token = localStorage.getItem('token');

      await axios.post('http://localhost:3000/api/auth/logout',{token}, { withCredentials: true })
        navigate('/login');
        
    }
  return (
    <div className='w-screen h-screen bg-blue-900 flex justify-center items-center flex-col gap-10 text-white text-4xl'>
      <div className='relative h-150 w-100 bg-blue-500 rounded-3xl p-10 text-3xl justify-center items-center text-white flex flex-col gap-15'>
        <ArrowRightCircle className='absolute top-8 right-8 stroke-2 size-10 hover:stroke-gray-500' onClick={() => {
          navigate('/profile');
        }} />
        <div>Are you sure to logout!</div>
        <button onClick={logoutUser} className='bg-blue-400 active:scale-95 p-8 rounded-3xl hover:text-gray-300'>Logout</button>
      </div>
    </div>
  )
}

export default Logout
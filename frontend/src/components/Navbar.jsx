import React from 'react'
import {Home,PlusCircle,UserRoundPen} from 'lucide-react'
import {useNavigate} from 'react-router-dom'

const Navbar = () => {

  const navigate = useNavigate();


  return (
    <div className='fixed w-screen h-30 bg-blue-950 flex justify-center gap-15 bottom-0 items-center'>
        <div className='flex gap-30'>
            <Home size={50} strokeWidth={1.25} color='white' className='hover:stroke-gray-400 active:scale-95'
            onClick={()=>{
              navigate('/');
            }}/>
        <PlusCircle size={50} strokeWidth={1.25} color='white' className='hover:stroke-gray-400 active:scale-95' 
        onClick={()=>{
          navigate('/create-post')
        }}/>
        <UserRoundPen size={50} strokeWidth={1.25} color='white' className='hover:stroke-gray-400 active:scale-95' 
        onClick={()=>{
          navigate('/profile')
        }}/>
        </div>
    </div>
  )
}

export default Navbar
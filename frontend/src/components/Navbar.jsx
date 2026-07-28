import React from 'react'
import {Home,Save,UserRoundPen} from 'lucide-react'

const Navbar = () => {
  return (
    <div className='absolute w-screen h-30 bg-blue-950 flex justify-center gap-15 bottom-0 items-center'>
        <div className='flex gap-15'>
            <Home size={50} strokeWidth={1.25} color='white' className='hover:stroke-gray-400'/>
              <Save size={50} strokeWidth={1.25} color='white' className='hover:stroke-gray-400' />
              <UserRoundPen size={50} strokeWidth={1.25} color='white' className='hover:stroke-gray-400' />
        </div>
    </div>
  )
}

export default Navbar
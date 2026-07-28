import React from 'react'
import Navbar from '../components/Navbar'
import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'

const Home = () => {

    const [data, setdata] = useState('')

    useEffect(async()=>{
        await axios.get('http://localhost:3000/api/post/get-posts')
    },[])

  return (
    <div className='w-screen h-screen bg-blue-900 flex justify-center'>
        <div className='h-auto w-200'>
            
        </div>
        <Navbar/>
    </div>
  )
}

export default Home
import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import {ArrowRightCircle} from 'lucide-react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const DeletePost = () => {

    const [posts, setposts] = useState([])
    const navigate = useNavigate()

useEffect(()=>{

        axios.get('http://localhost:3000/api/post/profile', { withCredentials: true })
        .then((response)=>{
            
            setposts(response.data.post)

        })

},[])

async function deletePost(post){
    await axios.post('http://localhost:3000/api/post/delete-post',{post},{withCredentials:true})
    .then(()=>{
        navigate('/profile')
    })
}

  return (
      <div className='w-screen h-screen bg-blue-900 flex justify-center items-center'>
          <div className='h-250 w-150 flex flex-col gap-10 mb-32 mt-20 bg-blue-400 rounded-3xl p-10 relative'>
              <ArrowRightCircle className='stroke-white absolute stroke-1.5 size-12 right-5 hover:stroke-gray-500'
                  onClick={() => {
                      navigate('/settings')
                  }} />
              <div className='text-3xl text-white font-semibold mt-20 bg-blue-950 p-8 rounded-2xl flex justify-between'>
                  <button className='hover:text-gray-500'>
                      POSTS
                  </button>
              </div>
              <div className='h-full w-auto overflow-scroll post text-2xl flex gap-10 justify-start flex-wrap rounded-2xl'>
                  {
                      posts.map((post, idx) => {
                          return (
                              <img src={post.post} alt="" key={idx} className='w-60 h-100' onClick={()=>{
                                deletePost(post)
                              }}/>
                          )
                      })
                  }
              </div>
          </div>
          <Navbar/>
      </div>
  )
}

export default DeletePost
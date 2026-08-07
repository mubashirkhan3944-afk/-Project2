import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar'
const UserProfile = () => {

    const [posts, setposts] = useState([]);
    const [name, setname] = useState('')
    
    const user = useParams();
    

    useEffect(()=>{
        axios.post('http://localhost:3000/api/post/user-profile',{user},{withCredentials:true})
        .then((response)=>{

            setposts(response.data.posts)
            setname(response.data.profileuser.username)
            
        })
    },[])



  return (
      <div className='w-screen h-screen bg-blue-900 flex justify-center items-center'>
          <div className='h-250 w-150 flex flex-col gap-10 mb-32 mt-20 bg-blue-400 rounded-3xl p-10 relative'>
              <div className='p-05 flex gap-8 items-center text-3xl text-white font-semibold mt-20'>
                  <img src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png" className='h-20 w-20 rounded-full' />
                  <div>{name.toLocaleUpperCase()}</div>
              </div>
              <div className='text-3xl text-white font-semibold mt-15 bg-blue-950 p-8 rounded-2xl flex justify-between'>
                  <button className='hover:text-gray-500'>
                      POSTS
                  </button>
              </div>
              <div className='h-full w-auto overflow-scroll post text-2xl flex gap-10 justify-start flex-wrap rounded-2xl'>
                  {
                      posts.map((post, idx) => {
                          return (
                              <img src={post.post} alt="" key={idx} className='w-60 h-100' />
                          )
                      })
                  }
              </div>
          </div>
          <Navbar />
      </div>
  )
}

export default UserProfile
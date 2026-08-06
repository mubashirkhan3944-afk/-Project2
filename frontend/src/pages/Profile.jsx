import React from 'react'
import Navbar from '../components/Navbar'
import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'
import { Settings } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
const Profile = () => {

    const [name, setname] = useState('')
    const [posts, setposts] = useState([])
    const navigate=useNavigate()

useEffect(()=>{


        axios.get('http://localhost:3000/api/post/profile', { withCredentials: true })  
        .then((response)=>{

            setname(response.data.user.username);
            setposts(response.data.post)

        })
    
        },[])


async function getSaved(){
    const response = await axios.get('http://localhost:3000/api/post/profile-save',{withCredentials:true})
    setposts([])
    setposts(response.data.save);
    console.log(response.data.save)
}

async function getData() {
    const response = await axios.get('http://localhost:3000/api/post/profile', { withCredentials: true })

    setname(response.data.user.username);
    setposts(response.data.post)
    }

async function getLiked(){
    const response = await axios.get('http://localhost:3000/api/post/profile-like',{withCredentials:true})

    setposts([]);
    setposts(response.data.like)
}
    



  return (
      <div className='w-screen h-screen bg-blue-900 flex justify-center items-center'>
          <div className='h-250 w-150 flex flex-col gap-10 mb-32 mt-20 bg-blue-400 rounded-3xl p-10 relative'>
              <Settings className='stroke-white absolute stroke-1.5 size-12 right-5 hover:stroke-gray-500'
              onClick={()=>{
                navigate('/settings')
              }}/>
              <div className='p-05 flex gap-8 items-center text-3xl text-white font-semibold mt-20'>
                  <img src="https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png" className='h-20 w-20 rounded-full' />
                  <div>{name.toLocaleUpperCase()}</div>
              </div>
              <div className='text-3xl text-white font-semibold mt-15 bg-blue-950 p-8 rounded-2xl flex justify-between'>
                <button onClick={getData} className='hover:text-gray-500'>
                    POSTS
                </button>
                <button onClick={getSaved} className='hover:text-gray-500'>
                    SAVED
                </button>
                <button onClick={getLiked} className='hover:text-gray-500'>
                    LIKED
                </button>
              </div>
              <div className='h-full w-auto overflow-scroll post text-2xl flex gap-10 justify-start flex-wrap rounded-2xl'>
                  {
                    posts.map((post,idx)=>{
                        return (
                            <img src={post.post} alt="" key={idx} className='w-60 h-100'/>
                        )
                    })
                  }
              </div>
          </div>
          <Navbar/>
    </div>
  )
}


export default Profile
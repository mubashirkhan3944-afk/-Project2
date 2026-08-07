import React from 'react'
import Navbar from '../components/Navbar'
import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import { Bookmark, CircleUser, Heart, HeartOff, MessageCircle } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const Home = () => {

    const [data, setdata] = useState([])
    const navigate = useNavigate()

    useEffect(()=>{

         axios.get('http://localhost:3000/api/post/',{withCredentials:true})
        .then((Response)=>{

          setdata(Response.data.post);
          
        })
        .catch((error)=>{
          console.log(error)
        })
    },[])




    async function setLikes(post){
      try{
        const response =  await  axios.post('http://localhost:3000/api/post/like',{post},{withCredentials:true})

        if (response.data.like) {
          console.log("Video liked");
          setdata((prev) => prev.map((v) => v._id === post._id ? { ...v, likeCount: v.likeCount + 1 } : v))
        } else {
          console.log("Video unliked");
          setdata((prev) => prev.map((v) => v._id === post._id ? { ...v, likeCount: v.likeCount - 1 } : v))
        }

      }catch(error){
        console.log(error);  
      }

    }

    async function setSave(post){
      try{

        const response = await axios.post('http://localhost:3000/api/post/save',{post},{withCredentials:true})

        if(response.data.save){
          console.log("Video saved");
          setdata((prev) => prev.map((v) => v._id === post._id ? { ...v, saveCount: v.saveCount + 1 } : v))
        }else{
          console.log("Video unsaved");
          setdata((prev) => prev.map((v) => v._id === post._id ? { ...v, saveCount: v.saveCount - 1 } : v))
        }

      }catch(error){
        console.log(error);
      }
    }


  return (
    <div className='w-screen h-auto bg-blue-900 flex justify-center'>
        <div className='h-auto w-auto flex flex-col gap-10 mb-32 mt-5'>
        {data.map((data, idx) => {
          return (
            <div key={idx} className='overflow-hidden bg-white rounded-3xl flex flex-col justify-between relative  h-270 w-180'>
              <img src={data.post} alt="post" className='object-cover w-full h-full' />
              <div className='absolute bottom-0 w-full bg-transparent h-200 flex flex-col justify-between'>
                <div className='h-170 flex flex-col items-end gap-10 justify-end p-10'>
                  <div className='flex flex-col items-center gap-2 font-bold hover:text-white'>
                    <Heart className='size-10 stroke-2 ' onClick={() => {
                      setLikes(data)
                    }} />
                    <div>{data.likeCount ?? data.likesCount ?? data.likes ?? 0}</div>
                  </div>
                  <div className='flex flex-col items-center gap-2 font-bold hover:text-white'>
                    <Bookmark className='size-10 stroke-2 ' onClick={() => {
                      setSave(data)
                    }} />
                    <div>{data.saveCount ?? data.savesCount ?? data.save ?? 0}</div>
                  </div>
                </div>
                <div className='h-30 p-10 flex items-center gap-8'>
                  <CircleUser className='size-20 stroke-1 stroke-white bg-black rounded-full '
                  onClick={()=>{
                    navigate(`/user-profile/${data.user}`)
                  }}>
                    
                  </CircleUser>
                  <div className='text-3xl font-semibold text-white'>
                    <div>{data.caption}</div>
                  </div>
                </div>
              </div>
            </div>
          )
        })} 
        </div>
        <Navbar/>
    </div>
  )
}

export default Home
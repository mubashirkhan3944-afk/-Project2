import React,{useEffect} from 'react'
import {Aperture} from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios'

const Register = () => {

    const [username, setusername] = useState('');
    const [email, setemail] = useState('');
    const [password, setpassword] = useState('');
    const [errormsg, seterrormsg] = useState('');
    const [content, setcontent] = useState('')

    const navigate=useNavigate();


  useEffect(() => {

    const token = localStorage.getItem('token');

    if (token != 'undefined' && token!=null && token != '') {
      console.log(token)
      setcontent(<div className='absolute text-4xl text-red-500 flex justify-center w-screen mt-10'
        >Already Logged in! Click <button
        className='hover:text-gray-500 underline text-white mx-5'
        onClick={()=>{
          navigate('/logout')
        }}>LOGOUT</button> to logout</div>)
    }

  }, [])


    const formHandle=async(e)=>{
        e.preventDefault();

        await axios.post('http://localhost:3000/api/auth/register',{username,email,password})
        .then(()=>{

          navigate('/login')
          
        })
        .catch((error)=>{
            console.log(error.response.data.error);
            seterrormsg(error.response.data.error)
        })
    }

  return (
    <div className='w-screen h-screen bg-blue-950'>
        <form className='absolute top-0 left-0 h-250 w-150 bg-blue-400 rounded-3xl translate-x-[38vw] translate-y-[12vh] flex flex-col'
        onSubmit={formHandle}>
              <div className='flex flex-col justify-center items-center gap-8 w-full '>
                  <Aperture size={150} strokeWidth={1.25} />
                  <h1 className='text-6xl font-serif font-semibold'>INSTAGRAM</h1>
              </div>
              <div className='flex flex-col gap-10 text-4xl pl-10 mt-30 w-[80%] items-center'>
                <input type="text" placeholder='Username' className='h-20 outline-none border rounded-2xl p-10' 
                onChange={(e)=>{
                    setusername(e.target.value)
                }} value={username}/>
                  <input type="text" placeholder='Email' className='h-20 outline-none border rounded-2xl p-10' 
                  onChange={(e)=>{
                    setemail(e.target.value)
                  }} value={email}/>
                  <input type="password" placeholder='Password' className='h-20 outline-none border rounded-2xl p-10' 
                  onChange={(e)=>{
                    setpassword(e.target.value)
                  }} value={password}/>
              </div>
              <div className='flex justify-center'>
                  <button className='text-6xl font-bold mt-40 bg-blue-100 p-8 rounded-4xl font-serif'>Register</button>
              </div>
        </form>
          <div className='text-blue-500 text-3xl absolute top-290 left-250 hover:text-blue-800'
              onClick={() => {
                  navigate('/login');
              }}>Already have an account?</div>
      <div className='absolute text-4xl text-red-500 flex justify-center w-screen mt-10'>{errormsg}</div>
      {content}
    </div>
  )
}

export default Register
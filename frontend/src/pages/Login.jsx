import React from 'react'
import {Aperture} from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
const Login = () => {
    
    const [email, setemail] = useState('');
    const [password, setpassword] = useState('');
    const [errormsg, seterrormsg] = useState('');
    const [content, setcontent] = useState([])

    const navigate=useNavigate();


    const formHandle=async (e)=>{
        e.preventDefault();

        await axios.post('http://localhost:3000/api/auth/login',{email,password},{withCredentials:true})
        .then((response)=>{

          navigate('/');
          
        })
        .catch((error)=>{
            seterrormsg(error.response.data.message);
          if (errormsg ==='Already logged in'){
            console.log(errormsg)
               setcontent(<div className='absolute text-4xl text-white  mt-20 right-10 bg-blue-500 p-10 rounded-3xl hover:text-gray-400' 
               onClick={()=>{navigate('/')}}>Home!</div>)
            }
        })
    }

  return (
      <div className='w-screen h-screen bg-blue-950 relative'>
          <form className='absolute top-0 left-0 h-250 w-150 bg-blue-400 rounded-3xl translate-x-[38vw] translate-y-[12vh] flex flex-col'
          onSubmit={formHandle}>
              <div className='flex flex-col justify-center items-center gap-8 w-full '>
                  <Aperture size={150} strokeWidth={1.25} />
                  <h1 className='text-6xl font-serif font-semibold'>INSTAGRAM</h1>
              </div>
              <div className='flex flex-col gap-10 text-4xl pl-10 mt-30 w-[80%] items-center'>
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
                  <button className='text-6xl font-bold mt-60 bg-blue-100 p-8 rounded-4xl font-serif'>Login</button>
              </div>
          </form>
          <div className='text-blue-500 text-3xl absolute top-290 left-250 hover:text-blue-800'
          onClick={()=>{
            navigate('/register');
          }}>Dont have an account?</div>
          <div className='absolute text-4xl text-red-500 flex justify-center w-screen mt-10'>{errormsg}</div>
          {content}
    </div>
  )
}

export default Login
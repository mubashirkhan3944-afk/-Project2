import React, { useEffect } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import Home  from './pages/Home'
import Create from './pages/Create'
import Logout from './pages/Logout'
import Profile from './pages/Profile'
import Settings from './components/Settings'
import UserProfile from './pages/UserProfile'
import DeletePost from './pages/DeletePost'

const App = () => {



  return (


    <Routes>
      <Route path='/register' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/logout' element={<Logout/>}/>
      <Route path='/' element={<Home/>}/>
      <Route path='/create-post' element={<Create/>}/>
      <Route path='/profile' element={<Profile/>}/>
      <Route path='/settings' element={<Settings/>}/>
      <Route path='/user-profile/:id' element={<UserProfile/>}/>
      <Route path='/delete-post' element={<DeletePost/>}/>
    </Routes>
  
  )
}

export default App
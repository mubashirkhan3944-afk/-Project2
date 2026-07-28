import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import Home  from './pages/Home'
import Create from './pages/Create'

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/register' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/logout'/>
      <Route path='/' element={<Home/>}/>
      <Route path='/create-post' element={<Create/>}/>
      <Route path='/profile'/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
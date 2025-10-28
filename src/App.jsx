import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Navbar from '../Components/Navbar.jsx'
import Home from './Pages/Home.jsx'
import Rooms from './Pages/Rooms.jsx'
import Footer from '../Components/Footer.jsx'
import RoomsDetail from './Pages/RoomsDetail.jsx'
import Login from './Pages/Login.jsx'

const App = () => {
  return (
    <div>
      <Navbar />
      <div className='min-h-[70vh]'>
 <Routes>
 <Route path='/' element={<Home/>}/> 
 <Route path='/rooms' element={<Rooms/>}/> 
 <Route path='/rooms/:id' element={<RoomsDetail/>}/> 
 <Route path='/Login' element={<Login/>}/>
</Routes>
</div>
<Footer />
    </div>
  )
}

export default App
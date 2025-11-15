import React from 'react'
import Navbar from './components/Navbar'
import { Routes,Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Movies from './pages/Movies'
import MoviesDetail from './pages/MoviesDetail'
import SeatLayout from './pages/SeatLayout'
import MyBooking from './pages/MyBooking'
import Favourite from './pages/Favourite'
import {Toaster} from 'react-hot-toast'
import Footer from './components/Footer'
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';

const App = () => {

  const isAdminRoute=useLocation().pathname.startsWith('/admin')

  return (

    <div>
      <Toaster/>
      {!isAdminRoute && <Navbar  />}
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/movies' element={<Movies/>} />
        <Route path='/movies/:id' element={<MoviesDetail/>} />
        <Route path='/movies/:id/:date' element={<SeatLayout/>} />
         <Route path='my-bookings' element={<MyBooking/>} />
          <Route path='/favourite' element={<Favourite/>} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App

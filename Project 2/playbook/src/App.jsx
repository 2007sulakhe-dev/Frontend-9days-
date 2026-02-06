import React from 'react'
import Navbar from './components/Navbar.jsx'
import Body from './components/Body.jsx'
import Footer from './components/Footer.jsx'
import Login from './components/Login.jsx'
import  { useState } from 'react'



import  HomeCarousel   from './components/Carousel.jsx'

const App = () => {
  const[state,setState]=useState(false)
  return (
    <div>

             
    
       <Navbar state={state} statefunction={setState}/>
       {state?
        
         <div>
        <Body/>
        <HomeCarousel />
       <Footer/> </div>: <Login /> }
      
    </div>
  )
}

export default App

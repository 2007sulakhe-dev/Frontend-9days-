import React from 'react'
import './All.css'

const Navbar = ({state,statefunction}) => {
  return (
    
      <div class="background">

    <div class="main-navbar">
      <div class="Navbar">
  
        <div><h1>PLAY<br></br><i>BOOK</i></h1></div>

      <div class="Product">
          <p>Product</p>
        <p>Resourse</p>
        <p>Enterprice</p>
        <p>Pricing</p>
        <p>Solution</p>
      </div>

    </div>



  <div class="Getstarted">
    <div className="btn13">
      <p onClick={()=>statefunction(!state)}>{state?"Get started":"Login"}</p></div>
  </div>
 
  </div>  

    


    
  

    </div>
  )
}

export default Navbar


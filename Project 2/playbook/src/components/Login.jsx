import React from 'react'
import './All.css'

const Login = () => {
  return (
    <div class="main-box">
      <div class="box">
        <div class="box1">
          <h2>Login Page</h2>
          <lable htmlFor="">Username</lable>
         <div class="submit"> <input type="text" placeholder="Enter your name"/><br/></div>
          <lable htmlFor="">Email</lable>
         <div class="submit"> <input type="text" placeholder="Enter your Email"/><br/></div>
          <lable htmlFor="">Password</lable>
          <div class="submit"><input type="password" placeholder="Enter your password"/><br/></div>

         
        </div><br></br>
            <div class="submit">
            <button>Submit</button>
          </div>

      </div>
        
      
    </div>
  )
}

export default Login

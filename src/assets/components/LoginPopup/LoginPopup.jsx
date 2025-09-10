
import React ,{useState} from 'react'
import './LoginPopup.css'
import { assets } from '../../../Assest/admin_assets/assets'
const LoginPopup = ({ setShowLogin }) => {
    const [currentState,setCurrentState]=useState("Login")
  return (
    <div className='login-popup'>
        <form action="" className="login-popup-container">
           <div className="login-popup-title">
            <h2>{currentState}</h2>
            <img onClick={() =>setShowLogin(false)} src={assets.cross_icon} alt="" />
           </div>
           <div className="login-popup-inputs">
            {currentState==="Login" ? <></> : <input type="text" placeholder='Your username' required />}
            <input type="email" placeholder='Your email' required />
            <input type="password" placeholder='Your password' required />
           </div>
           <button>{currentState==="Sign Up"?"Create account":"Login"}</button>
           <div className="login-popup-condition">
            <input type="checkbox" required />
            <p>By creating an account, you agree to our Terms of Service and Privacy Policy</p>
           
           </div> 
            {currentState==="Login" ? <p>Create a new account? <span onClick={() => setCurrentState("Sign Up")}>Click here</span></p>: <p>Already have an account? <span onClick={() => setCurrentState("Login")}>Login here</span></p>}
        </form>
    </div>
  )
}

export default LoginPopup
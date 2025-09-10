import React, { useContext, useState } from 'react'
import './Navbar.css'
import { assets } from '../../../Assest/admin_assets/assets'
import { Link } from 'react-router-dom'
import { StoreContext } from '../StoreContext/StoreContext'

const Navbar = ({ setShowLogin }) => {
  const [menu,setMenu]=useState("Home")
  const {getTotalCartAmount}=useContext(StoreContext)
  return (
    <div className='navbar'>
        <Link to='/'><img src={assets.foodspot_logo} alt="" className='logo'/></Link>
        <ul className="navbar-menu">
            <Link to='/' onClick={()=>setMenu("Home")} className={menu==="Home"?"active":""}>Home</Link>
            <a  href='#explore-menu' onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>menu</a>
            <a href='#app-download' onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"active":""}>mobile-app</a>
            <a href='#footer' onClick={()=>setMenu("contact")} className={menu==="contact"?"active":""}>contact</a>
        </ul>
        <div className="navbar-right">
            <img src={assets.search_icon} alt="" />
            <div className="navbar-search-icon">
                <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link> {/** links are used here to route the pages from one to another e
                 * example http://localhost:5173/  onlick it royte to http://localhost:5173/cart  
                 */}
                <div className={getTotalCartAmount()===0 ? "":"dot"}></div>
            </div>
            <button onClick={()=>setShowLogin(true)}>sign in</button>
        </div>

    </div>
  )
}

export default Navbar
import React from 'react'
import './Footer.css'
import { assets } from '../../../Assest/admin_assets/assets'
const Footer = () => {
  return (
    <div className='footer' id='footer'>  {/** here id footer used for a tags to navigate scroll whn u naviagte  */}

      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.foodspot_logo} alt="" />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam a ipsa illum magnam et amet officiis error accusamus facilis, quis, numquam perferendis possimus fuga voluptates asperiores, repellat mollitia dolorem minus.</p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
          </div>
        </div>

        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>Email: example@example.com</li>
            <li>Phone: +1234567890</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">
        &copy; 2024 Your Company. All rights reserved.
      </p>
    </div>
  )
}

export default Footer
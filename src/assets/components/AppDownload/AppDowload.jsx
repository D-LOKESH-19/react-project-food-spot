import React from 'react'
import './AppDownload.css'
import { assets } from '../../../Assest/admin_assets/assets'
export const AppDowload = () => {
  return (
    <div className='app-download' id='app-download'>
        <p>Download our app for the best experience! <br />Tomatop App</p>
        <div className="app-download-platforms">
            <img src={assets.play_store} alt="Play Store" />
            <img src={assets.app_store} alt="App Store" />
        </div>

    </div>
  )
}

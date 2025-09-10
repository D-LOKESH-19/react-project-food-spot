import React ,{useState} from 'react'
import './Home.css'
import Header from '../../assets/components/Header/Header'
import ExploreMenu from '../../assets/components/ExploreMenu/ExploreMenu'
import FoodDisplay from '../../assets/components/FoodDisplay/FoodDisplay'
import { AppDowload } from '../../assets/components/AppDownload/AppDowload'

const Home = () => {
   const [category,setCategory]=useState("All")
  return (
    <div>
        <Header />
        <ExploreMenu category={category} setCategory={setCategory} />
        <FoodDisplay category={category}/>
       <AppDowload/>
    </div>
  )
}

export default Home
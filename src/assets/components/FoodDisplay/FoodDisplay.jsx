import React,{useContext} from 'react'
import './FoodDisplay.css'

import { StoreContext } from '../StoreContext/StoreContext'
import FoodItem from '../FoodItem/FoodItem';
const FoodDisplay = ({category}) => {
    const {food_list}=useContext(StoreContext);
  return (
    <div className='food-display' id='food-display'>
        <h2>Top dishes near you</h2>
        <div className="food-display-list">
           {food_list.map((item,index)=>{
            {/** here we adding if statemnt to filer the items before it re render by 
              deafult ALl it apper whn onlicj on menubar explored fro there it passes the category name so all those relates field it apper 
              from the food_item list
              for example   here all categoty of salad is apperiang of re rending item 
              {
                      _id: "1",
                      name: "Greek salad",
                      image: food_1,
                      price: 12,
                      description: "Food provides essential nutrients for overall health and well-being",
                      category: "Salad"
                  },
                  {
                      _id: "2",
                      name: "Veg salad",
                      image: food_2,
                      price: 18,
                      description: "Food provides essential nutrients for overall health and well-being",
                      category: "Salad"
                  }, {
                      _id: "3",
                      name: "Clover Salad",
                      image: food_3,
                      price: 16,
                      description: "Food provides essential nutrients for overall health and well-being",
                      category: "Salad"
                  }, {
                      _id: "4",
                      name: "Chicken Salad",
                      image: food_4,
                      price: 24,
                      description: "Food provides essential nutrients for overall health and well-being",
                      category: "Salad"
                  } 
              */ }
            if(category==="All" || item.category===category){
            return <FoodItem key={index} id={item._id} name={item.name} description={item.description} price={item.price}  image={item.image}/>
            }
           })}
        </div>
    </div>
  )
}

export default FoodDisplay
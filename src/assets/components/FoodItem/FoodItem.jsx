import React, { useContext } from 'react';
import './FoodItem.css';
import { assets } from '../../../Assest/admin_assets/assets';
import { StoreContext } from '../StoreContext/StoreContext';

const FoodItem = ({ id, name, price, description, image }) => {
  /**With props → you access via props.key. u need to call as props.id  props.item so on
    { id, name, price, description, image }  is destructuring → you directly pull out key as a variable. just call its name like id price  */ 
//  const [itemCount, setItemCount] = useState(0); 
  const {cartItems,addToCart,removeFromCart}=useContext(StoreContext) 
  console.log(cartItems)
  // here we are using useContext to get the value from StoreContext which is created in StoreContext.jsx file
  // cartItems is an object which store the itemId as key and its count as value
  // addToCart and removeFromCart are functions which are used to add and remove items from cart respectively

  return (
    <div className='food-item'>
      <div className="food-item-img-container">
        <img className="food-item-image" src={image} alt="" />
        {console.log(id+"food item")}
        {!cartItems[id] ? (
          
          <img className='add' onClick={()=>addToCart(id)} src={assets.add_icon_white} alt='' />
        ) : (
          <div className='food-item-counter'>
            
            <img  onClick={()=>removeFromCart(id)}src={assets.remove_icon_red} alt="" />
            <p>{cartItems[id]}</p>
            <img  onClick={()=>addToCart(id)} src={assets.add_icon_green} alt="" />
          </div>
        )} 
      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="" />
        </div>
        <p className="food-item-desce">{description}</p>
        <p className="food-item-price">${price}</p>
      </div>
    </div>
  );
};

export default FoodItem;
import { createContext, useEffect, useState } from 'react';
import { food_list } from '../../../Assest/admin_assets/assets';

// eslint-disable-next-line react-refresh/only-export-components
export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({});

  const addToCart = (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 })); // here ...prev is used to store an objects , wr insi
      // it has value empty object { } and then we are adding key value pair to it  wr [itemId] is key and prev[itemId]+1 is value   
      // prev[itemId] is used to get the current count of that item and incrementing it by 1 it store object value  wr [Ideamid] store key of an object itemId
    }
  };

  const removeFromCart = (itemId) => {
    {console.log(itemId)}
    if (cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
    }
  };

  const getTotalCartAmount =()=> {
    let totalAmount =0;
    for(const item in cartItems){
      if(cartItems[item]>0){
        let itemInfo = food_list.find((product)=>product._id===item);
        totalAmount+=itemInfo.price* cartItems[item];

      }
      
    }
    return totalAmount;
  }

  useEffect(() => { // useEffect runs after every render by default.
    // But since you gave it a dependency array ([cartItems]), it only runs when cartItems changes.
    console.log("🛒 Cart Updated:", cartItems);
  }, [cartItems]);

  const contextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
  };

    /** StoreContext.Provider = the person who gives the box to all child components.
        value={contextValue} = putting our state + functions into the box.
        {props.children} = any components wrapped inside <StoreContextProvider> will have access to that box.
   */

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;

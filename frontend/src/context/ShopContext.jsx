import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";


export const ShopContext = createContext();

const shopContextProvider = (props) => {
  const currency = "₹";
  const delivery_fee = 10;
  const backendUrl = import.meta.env.VITE_BACKEND_URL
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [products,setProducts] =useState([])
  const [token ,setToken] = useState('')
  const navigate = useNavigate()

  const addToCart = async (itemId, size) => {
    let cartData = structuredClone(cartItems);
    if (!size) {
      toast.error("Select Product Size");
      return;
    }

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }
    setCartItems(cartData);
    
    if (token) {
      try {

        
        await axios.post(
          `${backendUrl}/api/cart/add`, 
          { itemId, size }, 
          { headers: { token: token } }
        );
                

      } catch (error) {
        console.log(error)
        toast.error(error.message)
        
      }
    }

  };
  const getCartCount = () => {
    let totalCount = 0;
  
    for (const itemId in cartItems) {
      const sizes = cartItems[itemId]; 
      for (const size in sizes) {
        totalCount += sizes[size]; 
      }
    }
  
    return totalCount;
  };
  
    const updateQuantity = async (itemId,size,quantity) =>{
        let cartData = structuredClone(cartItems)

        cartData[itemId][size] =quantity;

        setCartItems(cartData);

        if (token) {
          try {
          const response = axios.post(`${backendUrl}/api/cart/update` , {itemId,size,quantity} , {headers: { token: token }})
          } catch (error) {
            console.log(error)
        toast.error(error.message)
        
          }
        }
    }

    const getCartAmount = () => {
      let totalAmount = 0;
    
      for (const productId in cartItems) {
        const product = products.find((p) => p._id === productId);
        if (!product) continue;
    
        const sizes = cartItems[productId];
        for (const size in sizes) {
          const quantity = sizes[size];
          if (quantity > 0) {
            totalAmount += product.price * quantity;
          }
        }
      }
    
      return totalAmount;
    };
    const getProductsData = async () => {
      try {
        
       const response = await axios.get(backendUrl + '/api/product/list');
        if (response.data.success) {
          setProducts(response.data.products)
        }else{
          toast.error(response.data.message)
        }
        
  
        
      } catch (error) {
        console.log(error);
        toast.error(error.message)
      }
    }
    const getUserCart = async (token) =>{
      try {
        const response = await axios.post(`${backendUrl}/api/cart/get`,{},{headers:{token}})
        if (response.data.success) {
          setCartItems (response.data.cartData)
        }
      } catch (error) {
        console.log(error)
        toast.error(error.message)
        
      }
    }


    useEffect (()=>{
      getProductsData()
    },[])

    useEffect(()=>{
      if (!token && localStorage.getItem('token')) {
        setToken(localStorage.getItem('token'))
        getUserCart(localStorage.getItem('token'))
      }
    })


  const value = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    addToCart,
    cartItems,
    getCartCount,
    updateQuantity,
    getCartAmount,
    navigate,
    backendUrl,
    token,setToken,
    setCartItems
  };
  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};
export default shopContextProvider;

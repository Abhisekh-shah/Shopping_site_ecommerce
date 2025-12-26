import React, { useEffect, useState } from "react";
import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title"
import ProductItem from "./ProductItem";
function RelatedProducts({ category, subCategory }) {
  const { products } = useContext(ShopContext);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      // Custom Linear Search Filter Algorithm
      const linearFilter = (arr, key, value) => {
        const result = [];
        for (let i = 0; i < arr.length; i++) {
          if (arr[i][key] === value) {
            result.push(arr[i]);
          }
        }
        return result;
      };
      
      // Start with all products
      let productsCopy = [...products]; // Using spread operator instead of slice()
      
      // Filter by category using linear search
      productsCopy = linearFilter(productsCopy, 'category', category);
      
      // Filter by subcategory using linear search
      productsCopy = linearFilter(productsCopy, 'subCategory', subCategory);
      
      // Take first 5 items
      const getFirstN = (arr, n) => {
        const result = [];
        const limit = Math.min(n, arr.length);
        for (let i = 0; i < limit; i++) {
          result.push(arr[i]);
        }
        return result;
      };
      
      setRelated(getFirstN(productsCopy, 5));
    }
  }, [products, category, subCategory]); // Added dependencies
  return (
  <div className="my-24">
    <div className="text-center text-3xl py-2">
       <Title text1={'RELATED'} text2={'PRODUCTS'}/>
    </div>
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
    {related.map((item,index)=>(
        <ProductItem key={index} id={item._id} name={item.name} price={item.price} image={item.image}/>
    ))}
  </div>
  </div>
  )
}

export default RelatedProducts;

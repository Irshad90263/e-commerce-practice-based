import instance from './axios';
import React, { createContext, useEffect, useState } from 'react'

export const ProductContext=createContext();

function Context(props) {

    const [Products,setProducts]=useState(JSON.parse(localStorage.getItem('products')) || null);

    // const getProducts=async ()=>{
    //     try {
    //         const {data}=await instance("/products")
    //         // console.log('this',data);
            
    //         setProducts(data);
            
    //     } catch (error) {
    //         console.log(error);
            
    //     }
    // }

    // useEffect(()=>{
    //     getProducts();
    // },[]);
  return (
    <ProductContext.Provider value={[Products,setProducts]}>
            {props.children}
    </ProductContext.Provider>
  )
}

export default Context;
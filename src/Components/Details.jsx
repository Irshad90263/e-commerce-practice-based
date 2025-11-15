import React, {useContext, useEffect, useState } from 'react'
import {Link, useNavigate, useParams } from 'react-router-dom'
import instance from '../Utils/axios';
import Loading from './Loading';
import { ProductContext } from '../Utils/Context';

function Details() {

  const [products , setProducts] = useContext(ProductContext)

  const [product,setProduct]=useState(null);
  const {id}=useParams();
  // console.log(id);
  

  // const getSingleProduct=async ()=>{
  //       var {data}=await instance(`./products/${id}`)
  //       setProduct(data);
  //       // console.log('details',data);
  // }

  useEffect(()=>{
    // getSingleProduct();
    !product && setProduct(products.filter((item)=>item.id==id)[0])
    // if(!product){
    //   setProduct(products.filter(item=>item.id==id))
    // }
  },[]);

  console.log(products);
  

  const deleteProduct = () =>{
    setProducts(products.filter(item=>item.id!=id));
    localStorage.setItem('products', JSON.stringify(products.filter(item=>item.id!=id)));
  }

  return (product?
    <div className='w-[70%] h-full flex jsutify-between m-auto p-[10%]'>
        <img className='object-contain h-[80%] w-[40%]' src={product.image} alt="problem" />
        <div className="content w-[50%]">
          <h1 className="text-4xl">
            {product.title}
          </h1>
          <h3 className="text-zinc-400 my-5">
            {product.category}
          </h3>
          <h2 className='text-red-300 mb-3'>{product.price}</h2>
          <p className='mb-[5%]'>{product.description}</p>
          <Link to={`/edit/${product.id}`} className='mr-[5%] border border-blue-200 text-blue-300 rounded px-4 py-2'>Edit</Link>
          <Link to={'/'} onClick={deleteProduct} className='border border-red-200 text-red-300 rounded px-4 py-2'>Delete</Link>
        </div>
    </div>:<Loading/>
  )
}

export default Details
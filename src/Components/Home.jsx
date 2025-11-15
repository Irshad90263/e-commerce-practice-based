import React, { useContext, useEffect, useState } from 'react'
import Nav from './Nav'
import { Link, useLocation } from 'react-router-dom'
import { ProductContext } from '../Utils/Context'
import Loading from './Loading'
import instance from '../Utils/axios'

const Home = () => {
  const [Products]=useContext(ProductContext);
  // console.log(Products);

  const {search}=useLocation();
  // console.log('location',search);
  const category=decodeURIComponent(search.split("=")[1]);
  // console.log(category);
  
  const withoutSpace = category.trim();
  // console.log("withou",withoutSpace);
  
  // console.log( 'cat',category);
  const [filterproducts, setfilterproducts] = useState(null)

  // let filterData=Products;

  // const getCategoyProducts = async () => {
  //       try {
  //         const {data} = await instance(`/products/category/${withoutSpace}`);
  //         // console.log( 'catdata');
  //         setfilterproducts(data);
          
          
  //       } catch (error) {
  //         console.log(error);
          
  //       }
  // }

  useEffect( () => {
    if(category != "undefined"){
      // getCategoyProducts();
      setfilterproducts(Products.filter(item=>item.category==withoutSpace))
    }
  },[category]); 

  // console.log("Filter Data",filterproducts);
  // console.log(category);
  
  
  
  
  return (search && filterproducts?
    <>
    <Nav/>
    <div className="h-full w-[85%] p-10 pt-[5%] flex flex-wrap overflow-x-hidden overflow-y-auto">
        {filterproducts.map((p,i)=>(
          <Link key={i} to={`/details/${p.id}`} className="card p-3 mr-3 mb-3 border shadow rounded w-[18%] h-[30vh] flex flex-col items-center justify-center">
          <div className="hover:scale-110 duration-200 mb-3 w-full h-[80%] bg-contain bg-no-repeat bg-center" style={{ backgroundImage: `url(${p.image})` }}>
          </div>
          <h1 className="hover:text-blue-400">{p.title}</h1>
        </Link>
        ))}
      </div>
    </> :
    Products?
    <>
    <Nav/>
    <div className="h-full w-[85%] p-10 pt-[5%] flex flex-wrap overflow-x-hidden overflow-y-auto">
        {Products.map((p,i)=>(
          <Link key={i} to={`/details/${p.id}`} className="card p-3 mr-3 mb-3 border shadow rounded w-[18%] h-[30vh] flex flex-col items-center justify-center">
          <div className="hover:scale-110 duration-200 mb-3 w-full h-[80%] bg-contain bg-no-repeat bg-center" style={{ backgroundImage: `url(${p.image})` }}>
          </div>
          <h1 className="hover:text-blue-400">{p.title}</h1>
        </Link>
        ))}
      </div>
    </>:<Loading/>
  )
}

export default Home
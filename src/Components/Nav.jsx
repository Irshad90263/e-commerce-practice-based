import React, { useContext, useState } from 'react'
import { ProductContext } from '../Utils/Context'
import { Link } from 'react-router-dom'

function Nav() {

  const [products] = useContext(ProductContext);
  let uniqe_categories = products && products.map(item => item.category);
  uniqe_categories = [...new Set(uniqe_categories)];
  // console.log('uni category',uniqe_categories);


  const color = () => {
    return `rgba(${(Math.random()*255).toFixed()},${(Math.random()*255).toFixed()},${(Math.random()*255).toFixed()},${0.5})`
  }
  

  return (
    <nav className="h-full w-[15%] bg-zinc-100 flex flex-col items-center pt-5">
        <Link to="/create" className="border border-blue-200 text-blue-300 rounded px-5 py-3">Add New Product</Link>
        <hr className="w-[80%] my-3" />
        <h1 className="text-2xl w-[80%] mb-3">Category Filter</h1>
        <div className="w-[80%]">
          {uniqe_categories.map((item,i)=>(
            <Link to={`/? category = ${ item } `} key={i} className="mb-3 flex items-center">
            <span style={{backgroundColor:color()}} className="w-[15px] h-[15px] rounded-full mr-2 mt-1">
            </span>
            {item}
          </Link>
          ))}
        </div>
      </nav>
  )
}

export default Nav
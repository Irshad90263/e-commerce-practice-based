import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProductContext } from "../Utils/Context";

function Edit() {
  const [products, setProducts] = useContext(ProductContext);
  const navigate = useNavigate()
  const {id} = useParams()
  const [product, setProduct] = useState({
    title:"",
    image:"",
    category:"",
    price:"",
    description:""
  })

  useEffect(() => {
    setProduct(products.filter(p => p.id == id)[0])
  },[])
  const changeHandler = (e) => {
    // console.log(e.target.name, e.target.value);
    setProduct({...product, [e.target.name]: e.target.value})
  }
  const addProductHandler = (e) => {
    e.preventDefault();
    if (
      product.title.trim().length < 5 ||
      product.image.trim().length < 5 ||
      product.category.trim().length < 5 ||
      product.price.length < 1 ||
      product.description.trim().length < 5
    ) {
      alert("Each and every field must have 4 charecters..");
      return;
    }
    
    const pi = products.findIndex(p => p.id == id)
    
    const copyData = [...products];
    copyData[pi] = {...products[pi], ...product}

    console.log(copyData);
    setProducts(copyData);
    localStorage.setItem("products", JSON.stringify(copyData))
    navigate(-1)
  };

  
  return (
    <>
      <form
        onSubmit={addProductHandler}
        className="flex flex-col items-center p-[5%] w-screen h-screen"
      >
        <h1 className="mb-5 w-1/2 text-3xl ">Edit product</h1>

        <input
          type="url"
          placeholder="Image Link"
          className="text-1xl bg-zinc-100 rounded p-3 w-1/2 mb-3"
          value={product.image}
          name="image"
          onChange={changeHandler}
        />

        <input
          type="text"
          id="title"
          placeholder="title"
          className="text-1xl bg-zinc-100 rounded p-3 w-1/2 mb-3"
          value={product.title}
          name="title"
          onChange={changeHandler}
        />

        <div className="w-1/2 flex justify-between">
          <input
            type="text"
            placeholder="Category"
            className="text-1xl bg-zinc-100 rounded p-3 w-[48%] mb-3"
            value={product.category}
            name="category"
          onChange={changeHandler}
          />

          <input
            type="number"
            id="title"
            placeholder="Price"
            className="text-1xl bg-zinc-100 rounded p-3 w-[48%] mb-3"
            value={product.price}
            name="price"
          onChange={changeHandler}
          />
        </div>

        <textarea
          className="text-1xl bg-zinc-100 rounded p-3 w-1/2 mb-3"
          rows={6}
          value={product.description}
          placeholder="Enter Product Description"
          name="description"
          onChange={changeHandler}
        ></textarea>
        <div className="w-1/2">
          <button className=" py-2 px-6 border rounded border-blue-200 text-blue-300">
            Edit product
          </button>
        </div>
      </form>
    </>
  );
}

export default Edit;
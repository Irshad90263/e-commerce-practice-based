import React, { useContext, useState } from 'react'
import { ProductContext } from '../Utils/Context';
import { nanoid } from 'nanoid';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {

    const nevigate = useNavigate();

   const [products , setProducts] = useContext(ProductContext)

    const [image, setImage] = useState("");
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");


    const submitHandler = (e)=>{
        e.preventDefault();

        if(image.trim().length < 5 || title.trim().length < 5 || category.trim().length < 5 || price.trim().length < 5 || description.trim().length < 5){
            alert('every fields must have four characters')
        }
        else{
            const productData={
            id : nanoid(),
            image,
            title,
            category,
            price,
            description
        };
        setProducts([...products, productData])
        localStorage.setItem('products',JSON.stringify([...products, productData]))
        }
        nevigate('/')
    }
    console.log(products);

    return (
        <form onSubmit={submitHandler} className='flex flex-col items-center p-[5%] w-screen h-screen'>
            <h1 className="mb-5 w-1/2 text-3xl">Add New Product</h1>
            <input type="url" placeholder='Image link' className='text-xl bg-zinc-100 rounded p-3 w-1/2 mb-3' onChange={(e) => setImage(e.target.value)} value={image} />
            <input type="text" placeholder='Title' className='text-xl bg-zinc-100 rounded p-3 w-1/2 mb-3' onChange={(e) => setTitle(e.target.value)} value={title} />
            <div className="w-1/2 flex justify-between">
                <input type="text" placeholder='Category' className='text-xl bg-zinc-100 rounded p-3 w-[48%] mb-3' onChange={(e) => setCategory(e.target.value)} value={category} />
                <input type="number" placeholder='Price' className='text-xl bg-zinc-100 rounded p-3 w-[48%] mb-3' onChange={(e) => setPrice(e.target.value)} value={price} />
            </div>
            <textarea className='text-xl bg-zinc-100 rounded p-3 w-1/2 mb-6' rows='10' value={description} placeholder='Enter Product Description Here...' onChange={(e) => setDescription(e.target.value)}></textarea>
            <div className="w-1/2">
                <button className="self-start border border-blue-200 text-blue-300 rounded px-5 py-3">Add New Product</button>
            </div>
        </form>
    )
}

export default AddProduct
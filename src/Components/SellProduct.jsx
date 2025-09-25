import axios from 'axios';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { addDoc, collection } from "firebase/firestore"
import { db } from '../firebase/firebase';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { Loader } from 'react-feather';

const SellProduct = () => {

  const currentUser = useSelector((state=> state.user.currentUser))

  const navigate = useNavigate()

  const [imgUrl , setImgUrl] = useState(null)
  const [imgLoad , setImgLoad] = useState(false)
  const [load , setLoad] = useState(false)

  const form = useForm()
  const { register , handleSubmit , formState , reset } = form;
  const { errors } = formState;

  const productCollection = collection(db , "products")

  async function productSubmit(data){
      setLoad(true)
      let sendData = {...data , imageUrl : await imgUrl}
      try {
        await addDoc(productCollection , {...sendData , time : new Date().toLocaleString() , sold : false , user : { email : currentUser.userEmail , id : currentUser.userId }})
        toast.success("Product added successfully")
        navigate("/")
      } catch (error) {
        console.log(error.message);
        toast.error("Upload error !")
      }finally{
        setLoad(false)
        reset()
      }
  }


  async function handleImageUpload(e){
      const file = e.target.files[0];
      if(!file) return
      setImgLoad(true)

      const data = new FormData()
      data.append("file" , file)
      data.append("upload_preset" , "First_Time_Cloudinary")
      data.append("cloud_name" , "dlpiwweof")

      let response = await axios.post("https://api.cloudinary.com/v1_1/dlpiwweof/image/upload" , data)

      setImgUrl(response.data.url)
      setImgLoad(false)
  }

  return (
    <div className="min-h-[850px] flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-xl bg-gray-50 p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-black">Sell a Product</h2>

        <form onSubmit={handleSubmit(productSubmit)} >

        {
          (errors.title && <p style={{ color : "red" , textAlign : "center"}}>{errors.title.message}</p>) ||
          (errors.category && <p style={{ color : "red" , textAlign : "center"}}>{errors.category.message}</p>) ||
          (errors.price && <p style={{ color : "red" , textAlign : "center"}}>{errors.price.message}</p>) ||
          (errors.description && <p style={{ color : "red" , textAlign : "center"}}>{errors.description.message}</p>)
        }

          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-800 font-medium mb-1">
              Product Title
            </label>
            <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="Enter product name" {...register("title" , {required : {value : true , message : "Product title is required !"} ,
                minLength : {value : 3 , message : "Title must be 3 letters"}})} />
          </div>

          <div className="mb-4">
            <label htmlFor="category" className="block text-gray-800 font-medium mb-1">
              Category
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                {...register("category" , {required : {value : true , message : "Category is required !"}})}>
              <option value="">Select category</option>
              <option value="electronics">Electronics</option>
              <option value="fashion">Fashion</option>
              <option value="books">Stationary</option>
              <option value="home">Home & Kitchen</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="mb-4">
            <label htmlFor="price" className="block text-gray-800 font-medium mb-1">
              Price (₹)
            </label>
            <input type="number" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="Enter price" {...register("price" , {required : {value : true , message : "Price is required !"} , 
                validate : (val)=> val >= 0 || "Price msut be positive !"})}/>
          </div>

          <div className="mb-4">
            <label htmlFor="description" className="block text-gray-800 font-medium mb-1">
              Description
            </label>
            <textarea className="w-full px-4 py-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-black"
                rows="4" placeholder="Enter product description" {...register("description" , {required : {value : true , message : "Description is required !"} ,
                minLength : {value : 10 , message : "Description must be 10 letters"}})}>
            </textarea>
          </div>

          <div className="mb-6">
            <label htmlFor="photo" className="block text-gray-800 font-medium mb-1">
              Product Photo
            </label>

            {
              imgLoad ? 
                <>
                  <Loader className='animate-spin' size={18}/>
                  Loading...
                </>
                : 
                <img src={imgUrl} alt="image" className="border-1 p-4 rounded" />
            }

            <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e)} required
              className="w-full px-3 py-2 border border-gray-300 rounded-md file:bg-gray-900 file:text-white file:border-0 file:px-4 file:py-2 file:rounded-md file:cursor-pointer focus:outline-none focus:ring-2 focus:ring-black"/>
          </div>

          
          <button type="submit" disabled={load} className={`w-full flex items-center justify-center gap-2 
              ${load ? "bg-gray-600 cursor-not-allowed" : "bg-gray-800 hover:bg-gray-950"} 
              text-white py-2 rounded-lg transition-colors`}>
              {load ? (
                  <>
                      <Loader className="animate-spin" size={18} />
                      Uploading...
                  </>
              ) : (
                  "Submit Product"
              )}
          </button>

        </form>
      </div>
    </div>
  );
};

export default SellProduct;

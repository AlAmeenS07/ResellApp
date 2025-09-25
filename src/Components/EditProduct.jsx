import { doc, getDoc, updateDoc } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { db } from '../firebase/firebase'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { toast } from 'react-toastify'
import { Loader } from 'react-feather'

const EditProduct = () => {

  const [imgUrl , setImgUrl] = useState(null)
  const [load , setLoad] = useState(false);
  const [imgLoad , setImgLoad] = useState(false)
  
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(()=>{
      const editFun = async ()=>{
        try {
            let data = (await getDoc(doc(db , "products" , id))).data()
            setImgUrl(data.imageUrl)
            reset(data)
        } catch (error) {
          console.log(error.message);
        }
      }
      editFun()
  },[])

  const form = useForm()

  const { register , handleSubmit , formState , reset } = form;
  const { errors } = formState

  async function handleImage(e){
      let file = e.target.files[0];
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

  async function onEditSubmit(data){
    setLoad(true)
      try {
          let editData = {...data , imageUrl : await imgUrl }
          await updateDoc(doc(db , "products" , id) , editData)
          navigate("/")
          toast.success("Updated Successfully")
      } catch (error) {
        console.log(error.message);
        toast.error("Update Fail !")
      }finally{
        setLoad(false)
      }
  }

  return (
    <div>
      <div className="min-h-[850px] flex items-center justify-center bg-white px-4">
        <div className="w-full max-w-xl bg-gray-50 p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-6 text-center text-black">
            Edit Product
          </h2>

          <form onSubmit={handleSubmit(onEditSubmit)}>
            {
              (errors.title && <p style={{color : "red" , textAlign : "center"}}>{errors.title.message}</p>) ||
              (errors.category && <p style={{color : "red" , textAlign : "center"}}>{errors.category.message}</p>) ||
              (errors.price && <p style={{color : "red" , textAlign : "center"}}>{errors.price.message}</p>) ||
              (errors.description && <p style={{color : "red" , textAlign : "center"}}>{errors.description.message}</p>) 
            }

            <div className="mb-4">
              <label className="block text-gray-800 font-medium mb-1">
                Product Title
              </label>
              <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="Enter product name"  {...register("title" , {required : {value : true , message : "Title is required !"}})}/>
            </div>

            <div className="mb-4">
              <label className="block text-gray-800 font-medium mb-1">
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
              <label className="block text-gray-800 font-medium mb-1">
                Price (₹)
              </label>
              <input type="number"  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="Enter price" {...register("price" , {required : {value : true , message : "Price is required !"} , 
                validate : (val)=> val >= 0 || "Price msut be positive !"})}/>
            </div>

            <div className="mb-4">
              <label className="block text-gray-800 font-medium mb-1">
                Description
              </label>
              <textarea rows="4"  placeholder="Enter product description"
                className="w-full px-4 py-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-black"
                {...register("description" , {required : {value : true , message : "Description is required !"} ,
                minLength : {value : 10 , message : "Description must be 10 letters"}})}>
              </textarea>
            </div>

            <div className="mb-6">
              <label className="block text-gray-800 font-medium mb-1">
                Product Photo
              </label>
              
              { imgLoad ? 
                <>
                  <Loader className="animate-spin text-center" size={18} />
                  Loading...
                </>
              :
                  <img src={imgUrl} alt="image" className="border-1 p-4" />
              }

              <input type="file" accept="image/*" onChange={(e)=> handleImage(e)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md file:bg-gray-900 file:text-white file:border-0 file:px-4 file:py-2 file:rounded-md file:cursor-pointer focus:outline-none focus:ring-2 focus:ring-black"/>
            </div>
            
            <button type="submit" disabled={load} className={`w-full flex items-center justify-center gap-2 
              ${load ? "bg-gray-600 cursor-not-allowed" : "bg-gray-800 hover:bg-gray-950" } 
              text-white py-2 rounded-lg transition-colors`}>
              {load ? (
                <>
                  <Loader className="animate-spin" size={18} />
                  Updating...
                </>
              ) : (
                "Save Changes"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default EditProduct

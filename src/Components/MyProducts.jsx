import { collection, deleteDoc, doc, getDocs } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import swal from "sweetalert2"
import { db } from '../firebase/firebase'
import { toast } from 'react-toastify'

const MyProducts = () => {

  const navigate = useNavigate()

  const myEmail = useSelector((state) => state.user?.currentUser.userEmail);
  const [myProd , setMyProd] = useState([])

  useEffect(()=>{
    const myproducts = async ()=>{
      try {
          let prodDetials = await getDocs(collection(db , "products"))
          setMyProd(prodDetials.docs.map((doc)=> ({...doc.data()})))
      } catch (error) {
        console.log(error.message);
      }
    }
    myproducts()
  },[])

  const products = myProd.filter((product) => {
    return product.user.email == myEmail ? product : null
  })

  function handleDelete(product) {
    swal.fire({
      title: "Are you sure ?",
      text: "It will permanently delete!",
      icon: "warning",
      showCancelButton: true,
      cancelButtonText: "cancel",
      confirmButtonText: "Yes , Delete !"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          let deleteProduct = doc(db, "products", product.id)
          await deleteDoc(deleteProduct)
          toast.success("product deleted !")
          navigate("/")
        } catch (error) {
          console.log(error.message);
          toast.error("Failed")
        }
      }
    })
  }

  console.log(myProd);
  

  return (
    <div>
        <div className="min-h-screen bg-white p-6">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
              My Products
            </h1>

            {products.length === 0 ? (
              <p className="text-center text-gray-600">No products added.</p>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                  <div key={product.id} className="bg-gray-50 rounded-2xl shadow-md overflow-hidden flex flex-col">
                      <img src={product.imageUrl} alt={product.title} className="h-64 w-full p-2 object-contain" />
                      <div className="p-4 flex flex-col flex-grow">
                        <h2 className="text-lg font-semibold text-gray-900">
                          {product.title}
                        </h2>
                        <p className="text-sm text-gray-500 mb-2">
                          category : {product.category}
                        </p>
                        <p className="text-gray-700 mb-2">₹ {product.price}</p>
                        <p className="text-gray-600 text-sm flex-grow">
                          {product.description}
                        </p>
          
                        <h4 className="text-red-600 text-xl">{product.sold ? "sold" : ""}</h4>

                        <div className="mt-4 flex justify-between gap-2">
                          <button onClick={() =>
                            navigate(`/editproduct/${product.id}`, {
                              state: product,
                            })}
                            className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                            Edit
                          </button>
                          <button onClick={() => handleDelete(product)} className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition">
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
              )}
          </div>
        </div>
    </div>
  )
}

export default MyProducts

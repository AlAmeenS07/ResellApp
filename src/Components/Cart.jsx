import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import { db } from '../firebase/firebase'
import { toast } from 'react-toastify'
import { removeFromCart, setCart } from '../Store/CartSlice'

const Cart = () => {

  const cartItems = useSelector((state) => state.cart.products)
  const userId = useSelector((state) => state.user?.currentUser?.userId)
  const dispatch = useDispatch()

  const userCart = doc(db, "carts", userId)

  const totalPrice = cartItems.reduce((acc, val) => acc + Number(val.price), 0)

  const navigate = useNavigate()


  function handlePurchase() {
    Swal.fire({
      title: "Confirm?",
      icon: "info",
      showCancelButton: true,
      confirmButtonText: "Buy it"
    }).then((result) => {
      if (result.isConfirmed) {
        const proceed = async () => {
          for (let item of cartItems) {
            try {
                let itemDetails = (await getDoc(doc(db, "products", item.id))).data()
                console.log("cart ", itemDetails);
                if (itemDetails.sold) {
                  let removeSold = (await getDoc(userCart)).data().cartItems.filter((val) => val.id != item.id)
                  await setDoc(userCart, { cartItems: removeSold })
                  return toast.error(`${itemDetails.title} is just sold out !`)
                }
            } catch (error) {
              console.log(error.message);
            }
          }
          for (let item of cartItems) {
            try {
              let productUpdate = doc(db, "products", item.id)
              await updateDoc(productUpdate, { sold: true })
              await updateDoc(userCart, { cartItems: [] })
              toast.success("Purchased Successfully")
              dispatch(removeFromCart(item))
              navigate("/")
            } catch (error) {
              console.log(error.message);
              toast.error("Purchase fail !")
            }
          }
        }
        proceed()
      }
    })
  }

  async function handleRemove(item) {
    try {
      let cartItems = await getDoc(userCart)
      if (cartItems.exists()) {
        let cartData = cartItems.data().cartItems
        let updatedCart = cartData.filter((prd) => prd.id != item.id)
        await setDoc(userCart, { cartItems: updatedCart })
        dispatch(setCart(updatedCart))
      } else {
        console.log("No cart found");
      }
    } catch (error) {
      console.log("error : ", error.message);
    }
  }

  console.log(cartItems);


  return (
    <div className="min-h-screen bg-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-auto">

          <div className="lg:col-span-2 space-y-4">
            {cartItems.length === 0 ? (
              <p className="text-gray-600">Your cart is empty.</p>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-center bg-gray-50 rounded-md shadow-sm p-4 gap-4 relative">

                  <img src={item.imageUrl} alt={item.title} className="w-24 h-24 object-contain rounded-md" />

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 truncate">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.category}</p>
                    <p className="text-gray-600">Price: ₹{Number(item.price).toFixed(2)}</p>
                  </div>

                  <button className="ml-auto bg-red-500 hover:cursor-pointer hover:bg-red-600 text-white px-3 py-1 rounded-md transition duration-200"
                    onClick={() => handleRemove(item)}>
                    Remove
                  </button>

                </div>
              ))
            )}
          </div>

          {
            cartItems.length > 0 ?
              <div className="bg-gray-50 p-6 rounded-md shadow-md h-fit">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">Order Summary</h2>
                <div className="flex justify-between text-gray-700 mb-2">
                  <span>Items:</span>
                  <span>{cartItems.length}</span>
                </div>
                <div className="flex justify-between text-gray-700 mb-4">
                  <span>Total:</span>
                  <span className="font-semibold">₹{totalPrice.toFixed(2)}</span>
                </div>
                <button onClick={handlePurchase} className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200">
                  Proceed
                </button>
                <Link to="/" className="block text-center mt-3 text-sm text-blue-600 hover:underline">
                  Continue Shopping
                </Link>
              </div>
              : null
          }

        </div>
      </div>
    </div>
  )
}

export default Cart

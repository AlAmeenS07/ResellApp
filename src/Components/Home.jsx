import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setItems } from '../Store/ProductSlice'
import { useNavigate } from 'react-router-dom'
import { addToCart, setCart } from '../Store/CartSlice'
import { collection, doc, getDoc, getDocs, setDoc } from 'firebase/firestore'
import { db } from '../firebase/firebase'
import { toast } from 'react-toastify'
import { Loader  } from 'react-feather'

const Home = () => {

    const items = useSelector((state) => state.product.items)
    const isLogin = useSelector((state) => state.user.isLogin)
    const cartItems = useSelector((state)=> state.cart?.products)
    const [load, setLoad] = useState(false)
    const userId = useSelector((state) => state.user?.currentUser?.userId)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const productCollection = collection(db, "products");
    useEffect(() => {
        const getProducts = async () => {
            setLoad(true)
            try {
                let data = await getDocs(productCollection)
                let products = data.docs.map((doc) => ({ ...doc.data(), id: doc.id }))
                dispatch(setItems(products))
            } catch (error) {
                console.log("error : ", error.message);
            } finally {
                setLoad(false)
            }
        }
        getProducts()
    }, [])


    useEffect(() => {
        const getCartItems = async () => {
            try {
                let cartItems = await getDoc(doc(db, "carts", userId))
                if (cartItems.exists()) {
                    let cartData = cartItems.data()
                    dispatch(setCart(cartData.cartItems))
                } else {
                    console.log("No cart found for the user");
                }
            } catch (error) {
                console.log(error.message);
            }
        }
        getCartItems()
    }, [userId, dispatch])

    async function handleAddToCart(item) {
        if (!isLogin) {
            navigate("/login")
            return;
        }

        const userCart = doc(db, "carts", userId)
        try {
            let checkProducts = await getDoc(doc(db, "products", item.id))
            if (!checkProducts.data()) {
                return toast.error("Product doesn't exist !")
            }

            const cart = await getDoc(userCart)
            if (cart.exists()) {
                let cartData = cart.data()
                let updatedItems = [...cartData.cartItems, item]
                await setDoc(userCart, { cartItems: updatedItems })
            } else {
                await setDoc(userCart, { cartItems: [item] })
            }
            dispatch(addToCart(item))
            toast.success("Added to cart")
        } catch (error) {
            console.log(error.message);
            toast.error("Add to cart fail !")
        }
    }

    if (load) {
        return (
            <div className="flex items-center justify-center h-screen gap-2 text-gray-600">
                <Loader className="animate-spin text-gray-600" size={24} />
                <span>Loading...</span>
            </div>
        )
    }

    return (

        <div className="min-h-screen bg-white py-10">
            <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 box-border">
                <h1 className="text-3xl font-bold mb-8 text-center">Our Products</h1>

                <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

                    {items.map((item) => (
                        <div key={item.id} className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg border transition-shadow duration-300 w-full">
                            <img src={item.imageUrl || 'https://via.placeholder.com/150'} alt={item.title} className="w-full h-48 object-contain p-4 bg-white" />

                            <div className="p-4 flex flex-col">

                                <h2 className="text-lg font-semibold text-gray-800 line-clamp-2">{item.title}</h2>
                                <p className="text-gray-600 text-sm mt-1 line-clamp-2 flex-grow">{item.description}</p>
                                <div className="mt-3 flex items-center justify-between">
                                    <span className="text-blue-600 font-bold text-lg">₹{item.price}</span>
                                    {
                                    item.user.id !== userId ?
                                        <button onClick={() => handleAddToCart(item)} disabled={item.sold || cartItems.some((prd)=> prd.id == item.id)} 
                                        className={item.sold ? "bg-red-600 text-white px-4 py-1 text-sm rounded" : cartItems.some((prd)=> prd.id == item.id) ? "bg-gray-500 text-white px-4 py-1 rounded text-sm" : 
                                            "bg-gray-800  text-white px-4 py-1 rounded hover:cursor-pointer hover:bg-gray-700 text-sm"}>
                                            {item.sold ? "Sold Out" : cartItems.some((prd)=> prd.id == item.id) ? "Added" :  "Add to Cart"}
                                        </button>
                                        : ""
                                    }
                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </div>

    )
}

export default Home

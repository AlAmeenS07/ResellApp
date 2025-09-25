import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { removeUser } from '../Store/UserSlice'
import { toast } from 'react-toastify'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase/firebase'
import { User } from 'react-feather'

const Header = () => {

    const isLogin = useSelector((state) => state.user.isLogin)
    const cartNum = useSelector((state) => state.cart.numsItem)
    const first = useSelector((state)=> state.user?.currentUser?.userEmail[0].toUpperCase())
    
    const dispatch = useDispatch()
    const navigate = useNavigate()

    function handleLogout() {
        signOut(auth).then(() => {
            dispatch(removeUser())
        })
        toast.success("User Logged Out")
        navigate("/login")
    }

    return (
        <div className="pb-14">
          <nav className="bg-gray-100 shadow-md fixed w-full z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link to="/" className="flex-shrink-0 text-3xl font-bold text-orange-500">
                        Dekan
                    </Link>

                    <div className="flex items-center space-x-6 ml-4">
                        <Link to="/cart" className="relative">
                            <svg className="w-6 h-6 text-gray-700 hover:text-blue-500" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="9" cy="21" r="1" />
                                <circle cx="20" cy="21" r="1" />
                                <path d="M1 1h4l2.68 13.39a1 1 0 0 0 .99.81H19a1 1 0 0 0 .98-.8L23 6H6" />
                            </svg>
                            <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                                {isLogin ? cartNum : 0}
                            </span>
                        </Link>

                        <Link to="/myproducts" className="text-gray-700 border-2 border-gray-400 px-2.5 py-1.5 rounded-md hover:bg-gray-100 hover:border-gray-500 font-medium text-sm">
                            My Products
                        </Link>

                        <Link to="/sellproduct" className="text-gray-700 border-4 border-gray-600 rounded-full px-2 py-1 hover:border-gray-800 font-medium block whitespace-nowrap text-lg">
                            + SELL
                        </Link>


                        <div className="relative group">
                            {
                                isLogin ?
                                <div className="w-10 h-10 rounded-full text-xl border-black font-bold flex justify-center items-center bg-gray-300 overflow-hidden cursor-pointer">
                                    {first}
                                </div>
                                :
                                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200">
                                    <User className="text-gray-600" size={20} />
                                </div>
                            }

                            <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-40 bg-white border border-gray-200 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                                {
                                    isLogin ?
                                    <>
                                      <button onClick={handleLogout} className="block w-full border-1 rounded  text-left px-4 py-2 text-gray-700 hover:bg-red-700 hover:text-white hover:rounded-md">Logout</button>
                                    </>
                                    :
                                    <>
                                      <Link to="/login" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Login</Link>
                                      <Link to="/signup" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Signup</Link>
                                    </>
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </nav>
        </div>
    )
}

export default Header

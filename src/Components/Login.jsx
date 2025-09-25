import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase/firebase'
import { toast } from 'react-toastify'
import { Loader } from 'react-feather'
import { useDispatch } from 'react-redux'
import { setUser } from '../Store/UserSlice'

const Login = () => {

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [load, setLoad] = useState(false)
    const form = useForm();
    const { register, handleSubmit, formState, reset } = form;

    const { errors } = formState

    const onSubmitLogin = async (data) => {
        setLoad(true)
        try {
            let loginUser = await signInWithEmailAndPassword(auth, data.email, data.password);
            let userData = {
                userId : loginUser.user.uid,
                userEmail : loginUser.user.email
            }
            dispatch(setUser(userData))
            navigate("/")
            toast.success("Login successfully")
        } catch (error) {
            console.log(error.message);
            toast.error("Account doesn't exist !")
        } finally {
            reset()
            setLoad(false)
        }
    }

    return (
        <div>
            <div className="min-h-[550px] flex items-center justify-center bg-white px-4">
                <div className="max-w-md w-full bg-gray-50 p-8 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold mb-6 text-center text-black">Login to Your Account</h2>

                    <form onSubmit={handleSubmit(onSubmitLogin)} noValidate>
                        {
                            (errors.email && <p style={{ color: "red", textAlign: "center" }}>{errors.email.message}</p>) ||
                            (errors.password && <p style={{ color: "red", textAlign: "center" }}>{errors.password.message}</p>)
                        }
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-gray-700 font-medium mb-1">
                                Email
                            </label>
                            <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black-500"
                                placeholder="Enter your email" {...register("email", {
                                    required: { value: true, message: "Email is required !" },
                                    pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Enter Valid Email !" }
                                })} />
                        </div>

                        <div className="mb-6">
                            <label htmlFor="password" className="block text-gray-700 font-medium mb-1">
                                Password
                            </label>
                            <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black-500"
                                placeholder="Enter your password" {...register("password", {
                                    required: { value: true, message: "password is required !" },
                                    minLength: { value: 6, message: "Password must be 6 or above !" }
                                })} />
                        </div>

                        <button type="submit" disabled={load} className={`w-full flex items-center justify-center gap-2 
                            ${load ? "bg-gray-600 cursor-not-allowed" : "bg-gray-800 hover:bg-gray-950"} 
                            text-white py-2 rounded-lg transition-colors`}>
                            {load ? (
                                <>
                                    <Loader className="animate-spin" size={18} />
                                    Logging in...
                                </>
                            ) : (
                                "Login"
                            )}
                        </button>

                    </form>

                    <p className="text-sm text-center text-gray-700 mt-4">
                        Don't have an account? &nbsp;
                        <Link to="/signup" className="text-blue-600 hover:underline">
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Login

import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { auth } from '../firebase/firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { toast } from 'react-toastify'
import { Loader } from 'react-feather'
import { useDispatch } from 'react-redux'
import { setUser } from '../Store/UserSlice'


const Signup = () => {

    const dispatch = useDispatch()

    const [load , setLoad] = useState(false)
    const navigate = useNavigate()

    const form = useForm()
    const { register, handleSubmit, formState, watch , reset } = form;
    const { errors } = formState;

    const onFormSubmit = async(data) => {
        setLoad(true)
        try {
            let signupUser = await createUserWithEmailAndPassword(auth , data.email , data.password);
            console.log("User Created " , signupUser.user);
            const userData = {
                userId : signupUser.user.uid,
                userEmail : signupUser.user.email
            }
            dispatch(setUser(userData))
            toast.success("Signup successfully")
            navigate('/')
        } catch (error) {
            console.log(error.message);
            toast.error("Registration fail !")
        }finally{
            setLoad(false)
            reset()
        }
    }

    return (
        <div>
            <div className="min-h-screen flex items-center justify-center bg-white px-4">
                <div className="max-w-md w-full bg-gray-50 p-8 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold mb-6 text-center text-black">Create an Account</h2>

                    <form onSubmit={handleSubmit(onFormSubmit)} noValidate>

                        {
                            (errors.name && <p style={{ color: "red", textAlign : "center" }}>{errors.name.message}</p>) ||
                            (errors.email && <p style={{ color: "red" , textAlign : "center" }}>{errors.email.message}</p>) ||
                            (errors.password && <p style={{ color: "red" , textAlign : "center" }}>{errors.password.message}</p>) ||
                            (errors.confirmPassword && <p style={{ color: "red" , textAlign : "center" }}>{errors.confirmPassword.message}</p>)
                        }

                        <div className="mb-4">
                            <label className="block text-gray-700 font-medium mb-1">
                                Name
                            </label>
                            <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                                placeholder="Enter your name" {...register("name", {required: { value: true, message: "Name is required !" },
                                pattern: { value: /^[A-Za-z\s]+$/, message: "Name must be letter !" }})} />
                        </div>

                        <div className="mb-4">
                            <label className="block text-gray-700 font-medium mb-1">
                                Email
                            </label>
                            <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black-500"
                                placeholder="Enter your email" {...register("email", {required: { value: true, message: "Email is required !" },
                                pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Enter Valid Email !" }})} />
                        </div>

                        <div className="mb-4">
                            <label className="block text-gray-700 font-medium mb-1">
                                Password
                            </label>
                            <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black-500"
                                placeholder="Enter your password" {...register("password", {required: { value: true, message: "password is required !" },
                                minLength: { value: 6, message: "Password must be 6 or above !" }})} />
                        </div>

                        <div className="mb-6">
                            <label className="block text-gray-700 font-medium mb-1">
                                Confirm Password
                            </label>
                            <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black-500"
                                placeholder="Re-enter your password" {...register("confirmPassword", {required: { value: true, message: "Confirm Password is required !" },
                                minLength: { value: 6, message: "Password must be 6 or above !" }, validate: (val) => val === watch('password') || "password not match !"})} />
                        </div>

                        <button type="submit" disabled={load} className={`w-full flex items-center justify-center gap-2 
                            ${load ? "bg-gray-600 cursor-not-allowed" : "bg-gray-800 hover:bg-gray-950"} 
                            text-white py-2 rounded-lg transition-colors`}>
                            {load ? (
                                <>
                                    <Loader className="animate-spin" size={18} />
                                    Registering...
                                </>
                            ) : (
                                "Sign Up"
                            )}
                        </button>

                    </form>

                    <p className="text-sm text-center text-gray-700 mt-4">
                        Already have an account?{' '}
                        <Link to="/login" className="text-blue-600 hover:underline">
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Signup

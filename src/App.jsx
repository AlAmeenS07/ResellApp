import React, { useEffect } from 'react'
import { BrowserRouter as Router , Routes , Route, Navigate } from 'react-router-dom'
import Header from './Components/Header'
import Signup from './Components/Signup'
import Login from './Components/Login'
import SellProduct from './Components/SellProduct'
import { ToastContainer } from 'react-toastify'
import { Suspense } from 'react'
import Footer from './Components/Footer'
import { useDispatch, useSelector } from 'react-redux'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase/firebase'
import { removeUser, setUser } from './Store/UserSlice'
import EditProduct from './Components/EditProduct'
import Home from './Components/Home'

const LazyMyProd = React.lazy(()=> import("./Components/MyProducts"))
const LazyCart = React.lazy(()=> import("./Components/Cart"))

function App() {

  const dispatch = useDispatch()

  useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth , (user)=>{
        if(user){
          const userData = {
            userId : user.uid,
            userEmail : user.email
          }
          dispatch(setUser(userData))
        }else{
          dispatch(removeUser())
        }

        return ()=> unsubscribe()
    })
  },[dispatch])

  const isLogin = useSelector((state)=> state.user.isLogin)
  
  return (
    <>
      <ToastContainer position='top-right' autoClose={2000}/>
      <Router>
          <Header />
          <Routes>
              <Route path='/' element={<Home />}/>

              <Route path='/signup' element={isLogin ? <Navigate to="/"/> : <Signup />}/>
              <Route path='/login' element={ isLogin ? <Navigate to="/"/> : <Login />}/>
              <Route path='/sellproduct' element={ isLogin ? <SellProduct /> : <Navigate to="/login"/>}/>

              <Route path='/cart' element={isLogin ? 
                <Suspense fallback={<div className="flex items-center justify-center min-h-screen bg-white">
                                      <div className="text-3xl font-semibold text-blue-600 animate-pulse">
                                        Loading...
                                      </div>
                                    </div>}>
                    <LazyCart />
                </Suspense> : <Navigate to="/login" />}/>

              <Route path='/myproducts' element={isLogin ? 
                <Suspense fallback={<div className="flex items-center justify-center min-h-screen bg-white">
                                      <div className="text-3xl font-semibold text-blue-600 animate-pulse">
                                        Loading...
                                      </div>
                                    </div>}>
                    <LazyMyProd />
                </Suspense> : <Navigate to="/login"/>}/>

              <Route path='/editproduct/:id' element={<EditProduct />}/>
          </Routes>
          <Footer />
      </Router>
    </>
  )
}

export default App

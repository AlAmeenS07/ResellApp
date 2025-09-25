import { configureStore } from "@reduxjs/toolkit"
import cartReducer from "./Store/CartSlice"
import userReducer from "./Store/UserSlice"
import productReducer from "./Store/ProductSlice"

const store = configureStore({
    reducer : {
        cart : cartReducer,
        user : userReducer,
        product : productReducer
    }
})

export default store;

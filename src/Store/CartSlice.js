
import { createSlice } from "@reduxjs/toolkit"

const cartSlice = createSlice({
    name : "cart",
    initialState : {
        products : [],
        numsItem : 0
    },
    reducers : {
        setCart : (state , action)=>{
            state.products = action.payload
            state.numsItem = state.products.length
        },
        addToCart : (state , action)=>{
            state.products.push(action.payload)
            state.numsItem = state.products.length
        },
        removeFromCart : (state , action)=>{
            state.products.splice(state.products.indexOf(action.payload) , 1)
            state.numsItem = state.products.length
        },
        clearFullCart : (state)=>{
            state.products.length = 0
        }
    }
})

export const { setCart , addToCart , removeFromCart , clearFullCart } = cartSlice.actions;

export default cartSlice.reducer

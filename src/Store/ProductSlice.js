import { createSlice } from "@reduxjs/toolkit"


const productSlice = createSlice({
    name : "product",
    initialState : {
        items : []
    },
    reducers : {
        setItems : (state , action)=>{
            console.log(action.payload);
            
            state.items = action.payload
        },
        addItems : (state , action)=>{
            state.items.push(action.payload)
        },
        removeItem : (state, action)=>{
            state.items.splice(state.items.indexOf(action.payload) , 1)
        }
    }
})

export const {addItems , setItems , removeItem} = productSlice.actions

export default productSlice.reducer

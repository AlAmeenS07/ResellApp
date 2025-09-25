import { createSlice } from "@reduxjs/toolkit"


const userSlice = createSlice({
    name : "user",
    initialState : {
        currentUser : null,
        isLogin : false
    },
    reducers : {
        setUser : (state , action)=>{
            state.currentUser = action.payload
            state.isLogin = true
        },
        removeUser : (state)=>{
            state.currentUser = null
            state.isLogin = false
        }
    }
})

export const {setUser , removeUser} = userSlice.actions;

export default userSlice.reducer

import {createSlice} from "@reduxjs/toolkit"

const counterSlice = createSlice({
    name: "counter",
    initialState: {
        value: 0,
    },
    reducers:{
        increment: (state)=>{
            state.value += 1
        },
        decrement: (state)=>{
            state.value > 0 ? state.value -= 1: state.value
        },
        incrementbyAmount: (state, action)=>{
            state.value += action.payload
        }
    }
})

export const {increment, decrement, incrementbyAmount} = counterSlice.actions;

export default counterSlice.reducer;
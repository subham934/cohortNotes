import {configureStore} from "@reduxjs/toolkit"

import counterReducer from "../slice/counterSlice"
import themeReducer from "../slice/themeSlice"

export const storeHouse = configureStore({
    reducer:{
        counter: counterReducer,
        theme: themeReducer
    }
})

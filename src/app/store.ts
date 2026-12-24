import { configureStore } from '@reduxjs/toolkit'
import  counterSlice  from '../features/counter/counterSlice'
import  breadcumSlice  from '../features/breadcum/breadcumSlice'
import catagorySlice from '../features/catagory/catagorySlice'
import addtocrtSlice from '../features/addtocart/addtocrtSlice'


export const store = configureStore({
  reducer: {
    counter:counterSlice,
    bread:breadcumSlice,
    catagory:catagorySlice,

    addtocrt:addtocrtSlice
  }
})

// Infer the `RootState`, `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store
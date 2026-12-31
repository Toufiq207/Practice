import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'

// Define a type for the slice state
interface Product {
  name: string
  price: number
  img: string
  quantity: number
}

export interface CounterState {
  value: Product[]
}

// Define the initial state using that type
const initialState: CounterState = {
  value: []
}

export const addtocrtSlice = createSlice({
  name: 'addtocrt',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    addtocrtFunction: (state, action: PayloadAction<Product> )=> {
       
       
       
const alldata= state.value.find((item)=>item.name===action.payload.name)
      if(alldata){
        alldata.quantity+=1
      }else{
        state.value.push({...action.payload,quantity:1})
      }
    },
    incrementQuantity: (state, action: PayloadAction<Product>) => {
       
       state.value.map((item)=>{
        if(item.name===action.payload.name){
          item.quantity+=1
        }
    
       
       })
       

    },
    decrementQuantity: (state, action: PayloadAction<Product>) => {
       
       state.value.map((item)=>{
        if(item.name===action.payload.name){
         if(item.quantity>1){
           item.quantity-=1
         }
        }
    
       
       })
       

    },
    removeItem: (state, action: PayloadAction<Product>) => {
       
       state.value.map((item,index)=>{
        if(item.name===action.payload.name){
       state.value.splice(index,1)
       
        }
    
       
       })
       

    },
    // decrement: state => {
    //   state.value -= 1
    // },
    // // Use the PayloadAction type to declare the contents of `action.payload`
    // incrementByAmount: (state, action: PayloadAction<number>) => {
    //   state.value += action.payload
    // }
  }
})

// Action creators are generated for each case reducer function
export const { addtocrtFunction,  incrementQuantity, decrementQuantity,removeItem } = addtocrtSlice.actions

// Other code such as selectors can use the imported `RootState` type
export const selectCount = (state: RootState) => state.addtocrt.value

export default addtocrtSlice.reducer
import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'

// Define a type for the slice state
export interface CounterState {
  value: boolean

}

// Define the initial state using that type
const initialState: CounterState = {
  value: false,
}

export const catagorySlice = createSlice({
  name: 'catagory',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    catagoryFuntion: (state, action: PayloadAction<boolean> )=> {
      
      state.value=action.payload
      action.payload= state.value
      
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
export const { catagoryFuntion } = catagorySlice.actions

// Other code such as selectors can use the imported `RootState` type
export const selectCount = (state: RootState) => state.catagory.value

export default catagorySlice.reducer
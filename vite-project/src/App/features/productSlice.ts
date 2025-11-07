import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface ProductState {
  value: []
}

const initialState: ProductState = {
  value: [],
}

export const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    save_product: (state, action) => {
        // state - value = []
        // payload - is the data sent through dispatch
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes
      console.log(state);
      console.log(action)
      return action.payload;
    },
    delete_product: (state, action) => {
      
    },
    get_product: (state, action: PayloadAction<number>) => {
      
    },
    update_product: (state) => {

    }
  },
})

// Action creators are generated for each case reducer function
export const { save_product, delete_product, update_product, get_product } = productSlice.actions;

export default productSlice.reducer;
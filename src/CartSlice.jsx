import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addItem: (state, action) => {
      const existingItem = state.items.find((item) => item.id === action.payload.id);
      if (!existingItem) {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },

    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    updateQuantity: (state, action) => {
      const { id, type } = action.payload;
      const item = state.items.find((item) => item.id === id);
      if (item) {
        if (type === 'increment') {
          item.quantity += 1;
        } else if (type === 'decrement') {
          if (item.quantity > 1) {
            item.quantity -= 1;
          } else {
            state.items = state.items.filter((i) => i.id !== id);
          }
        }
      }
    },

    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;

export default cartSlice.reducer;

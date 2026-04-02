import { createSlice } from "@reduxjs/toolkit";

const loadFromStorage = () => {
  try {
    const data = localStorage.getItem("cart");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveToStorage = (items) => {
  localStorage.setItem("cart", JSON.stringify(items));
};

const cartSlice = createSlice({
  name: "cart",
  initialState: loadFromStorage(),
  reducers: {
    addToCart: (state, action) => {
      const existing = state.find(
        (item) => item.id === action.payload.id
      );
      if (existing) {
        existing.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
      saveToStorage(state);
    },
    removeFromCart: (state, action) => {
      const newState = state.filter(
        (item) => item.id !== action.payload
      );
      saveToStorage(newState);
      return newState;
    },
    updateQuantity: (state, action) => {
      const item = state.find(
        (i) => i.id === action.payload.id
      );
      if (item) {
        item.quantity = Number(action.payload.quantity);
      }
      saveToStorage(state);
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity } =
  cartSlice.actions;

export default cartSlice.reducer;
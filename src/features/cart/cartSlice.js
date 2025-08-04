import { createSlice } from "@reduxjs/toolkit";

const initialState = JSON.parse(localStorage.getItem("cart")) || [];

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const existingItem = state.find((item) => item.id === action.payload.id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.push({ ...action.payload, quantity: 1 });
            }
            localStorage.setItem("cart", JSON.stringify(state));
        },
        removeFromCart: (state, action) => {
            const newState = state.filter((item) => item.id !== action.payload);
            localStorage.setItem("cart", JSON.stringify(newState));
            return newState;
        },
        increaseQuantity: (state, action) => {
            const item = state.find((i) => i.id === action.payload);
            if (item) item.quantity += 1;
            localStorage.setItem("cart", JSON.stringify(state));
        },
        decreaseQuantity: (state, action) => {
            const item = state.find((i) => i.id === action.payload);
            if (item && item.quantity > 1) item.quantity -= 1;
            localStorage.setItem("cart", JSON.stringify(state));
        },
        clearCart: () => {
            localStorage.removeItem("cart");
            return [];
        },
    },
});

export const {
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";

const initialState = JSON.parse(localStorage.getItem("wishlist")) || [];

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState,
    reducers: {
        toggleWishlist: (state, action) => {
            const exists = state.find((item) => item.id === action.payload.id);
            let newState;
            if (exists) {
                newState = state.filter((item) => item.id !== action.payload.id);
            } else {
                newState = [...state, action.payload];
            }
            localStorage.setItem("wishlist", JSON.stringify(newState));
            return newState;
        },
    },
});

export const { toggleWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;

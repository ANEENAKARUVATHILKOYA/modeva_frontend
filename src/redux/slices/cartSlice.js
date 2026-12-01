import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
  fetchCart as fetchCartService,
  addCartItem,
  updateCartItem,
  removeCartItem,
} from "../../services/cartService";

// Fetch cart
export const getCart = createAsyncThunk(
  "cart/getCart",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchCartService();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch cart"
      );
    }
  }
);

// Add item to cart
export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ variant_id, quantity }, { dispatch, rejectWithValue }) => {
    try {
      const response = await addCartItem({ variant_id, quantity });
      await dispatch(getCart()).unwrap();
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to add item"
      );
    }
  }
);

// Update quantity
export const updateCartQuantity = createAsyncThunk(
  "cart/updateCartQuantity",
  async ({ id, quantity }, { dispatch, rejectWithValue }) => {
    try {
      const response = await updateCartItem(id, quantity);
      await dispatch(getCart()).unwrap();
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to update quantity"
      );
    }
  }
);

// Remove item
export const deleteCartItem = createAsyncThunk(
  "cart/deleteCartItem",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await removeCartItem(id);
      await dispatch(getCart()).unwrap();
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to remove item"
      );
    }
  }
);

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    items: [],
    total_items: 0,
    cart_total: 0,
    loading: false,
    error: null,
    actionLoading: false,
    actionError: null,
  },

  reducers: {
    clearCartState: (state) => {
      state.items = [];
      state.total_items = 0;
      state.cart_total = 0;
      state.error = null;
      state.actionError = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // Fetch cart
      .addCase(getCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items || [];
        state.total_items = action.payload.total_items || 0;
        state.cart_total = action.payload.cart_total || 0;
      })
      .addCase(getCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add item
      .addCase(addToCart.pending, (state) => {
        state.actionLoading = true;
        state.actionError = null;
      })
      .addCase(addToCart.fulfilled, (state) => {
        state.actionLoading = false;
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.actionLoading = false;
        state.actionError = action.payload;
      })

      // Update quantity
      .addCase(updateCartQuantity.pending, (state) => {
        state.actionLoading = true;
        state.actionError = null;
      })
      .addCase(updateCartQuantity.fulfilled, (state) => {
        state.actionLoading = false;
      })
      .addCase(updateCartQuantity.rejected, (state, action) => {
        state.actionLoading = false;
        state.actionError = action.payload;
      })

      // Remove item
      .addCase(deleteCartItem.pending, (state) => {
        state.actionLoading = true;
        state.actionError = null;
      })
      .addCase(deleteCartItem.fulfilled, (state) => {
        state.actionLoading = false;
      })
      .addCase(deleteCartItem.rejected, (state, action) => {
        state.actionLoading = false;
        state.actionError = action.payload;
      });
  },
});

export const { clearCartState } = cartSlice.actions;

export default cartSlice.reducer;

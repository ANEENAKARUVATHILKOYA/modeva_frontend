
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  placeOrder as placeOrderService,
  fetchOrders,
} from "../../services/orderService";

// PLACE ORDER
export const createOrder = createAsyncThunk(
  "orders/createOrder",
  async (_, { rejectWithValue }) => {
    try {
      return await placeOrderService();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Unable to place your order. Please try again."
      );
    }
  }
);

// GET ORDER HISTORY
export const getOrders = createAsyncThunk(
  "orders/getOrders",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchOrders();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Unable to fetch your orders."
      );
    }
  }
);

const orderSlice = createSlice({
  name: "orders",

  initialState: {
    orders: [],
    currentOrder: null,
    loading: false,
    error: null,
  },

  reducers: {
    clearOrderError: (state) => {
      state.error = null;
    },

    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // PLACE ORDER
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.currentOrder = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.currentOrder = action.payload;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ORDERS
      .addCase(getOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload.orders || [];
      })
      .addCase(getOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  clearOrderError,
  clearCurrentOrder,
} = orderSlice.actions;

export default orderSlice.reducer;

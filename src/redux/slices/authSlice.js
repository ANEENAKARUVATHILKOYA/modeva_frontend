
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
  loginUser as loginUserService,
  registerUser as registerUserService,
} from "../../services/authService";

// Read saved user safely
const getSavedUser = () => {
  try {
    return JSON.parse(localStorage.getItem("modeva_user"));
  } catch {
    return null;
  }
};

// Initial authentication state
const initialState = {
  user: getSavedUser(),
  token: localStorage.getItem("modeva_token") || null,
  isAuthenticated: Boolean(localStorage.getItem("modeva_token")),
  loading: false,
  error: null,
};

// REGISTER THUNK
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (userData, { rejectWithValue }) => {
    try {
      const data = await registerUserService(userData);

      localStorage.setItem("modeva_token", data.token);
      localStorage.setItem(
        "modeva_user",
        JSON.stringify(data.user)
      );

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    }
  }
);

// LOGIN THUNK
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      const data = await loginUserService(credentials);

      localStorage.setItem("modeva_token", data.token);
      localStorage.setItem(
        "modeva_user",
        JSON.stringify(data.user)
      );

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Login failed. Please try again."
      );
    }
  }
);

// Clear authentication
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuth: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
    },

    clearAuthError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // REGISTER
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearAuth, clearAuthError } = authSlice.actions;

// Logout thunk
export const logoutUser = () => (dispatch) => {
  localStorage.removeItem("modeva_token");
  localStorage.removeItem("modeva_user");

  dispatch(clearAuth());
};

export default authSlice.reducer;

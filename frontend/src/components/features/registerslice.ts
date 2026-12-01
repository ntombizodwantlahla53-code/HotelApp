import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface registerr {
  id?: number;
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface RegisterState {
  info: registerr;
  loading: boolean;
  error: string | null;
}

const initialState: RegisterState = {
  info: {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  },
  loading: false,
  error: null,
};

export const registerUser = createAsyncThunk(
  "registerr/registerUser",
  async (register:registerr,thunkAPI) => {
    try {
      const response = await fetch('api/auth/register', {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(register),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to create account");
      }
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    }
  }
);

export const registerSlice = createSlice({
  name: "register",
  initialState,

  reducers: {
    updateRegister: (
      state,action: PayloadAction<Partial<registerr>>) => {
      state.info = {...state.info,...action.payload,
      };
    },

    clearRegister: (state) => {
      state.info = {
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      };
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
      })

      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const {updateRegister,clearRegister,} = registerSlice.actions;
export default registerSlice.reducer;
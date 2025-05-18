import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { supabase } from '@/lib/supabaseClient';

// Tipe data user
interface UserState {
  user: any | null;
  loading: boolean;
  error: string | null;
}

// State awal
const initialState: UserState = {
  user: null,
  loading: false,
  error: null,
};

// Async login
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (
    { phone, password }: { phone: string; password: string },
    { rejectWithValue }
  ) => {
    const email = `${phone}@tokoyuli.com`; // di-convert jadi email dummy

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) return rejectWithValue(error.message);
    return data.user;
  }
);

// Async signup
export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (
    {
      phone,
      password,
      name,
    }: { phone: string; password: string; name?: string },
    { rejectWithValue }
  ) => {
    const email = `${phone}@tokoyuli.com`;

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
        },
      },
    });

    if (error) return rejectWithValue(error.message);
    return data.user;
  }
);

// Logout
export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  await supabase.auth.signOut();
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser(state, action) {
      state.user = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })

      // register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(registerUser.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })

      // logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
      });
  },
});

export const { setUser } = authSlice.actions;
export default authSlice.reducer;

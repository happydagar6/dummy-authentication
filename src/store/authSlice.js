import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Check local storage first to keep user logged in on refresh
  token: localStorage.getItem('token') || null,
  id: localStorage.getItem('id') || null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Action to run when API login is successful
    loginSuccess: (state, action) => {
      state.token = action.payload.token;
      state.id = action.payload.id;
      // Save to local storage as required by criteria
      localStorage.setItem('token', action.payload.token);
      localStorage.setItem('id', action.payload.id);
    },
    // Action to run when logging out
    logout: (state) => {
      state.token = null;
      state.id = null;
      localStorage.removeItem('token');
      localStorage.removeItem('id');
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
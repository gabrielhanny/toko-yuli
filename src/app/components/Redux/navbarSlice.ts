import { createSlice } from '@reduxjs/toolkit';

type NavbarState = {
  mobileOpen: boolean;
};

const initialState: NavbarState = {
  mobileOpen: false,
};

const navbarSlice = createSlice({
  name: 'navbar',
  initialState,
  reducers: {
    toggleMobileMenu(state) {
      state.mobileOpen = !state.mobileOpen;
    },
    closeMobileMenu(state) {
      state.mobileOpen = false;
    },
  },
});

export const { toggleMobileMenu, closeMobileMenu } = navbarSlice.actions;
export default navbarSlice.reducer;

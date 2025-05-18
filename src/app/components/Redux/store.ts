import { configureStore } from '@reduxjs/toolkit';

import authReducer from './authSlice';
import cartReducer from './cartSlice';
import navbarReducer from './navbarSlice';
import productReducer from './productSlice';
import searchReducer from './searchSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    navbar: navbarReducer,
    products: productReducer,
    cart: cartReducer,
    search: searchReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;

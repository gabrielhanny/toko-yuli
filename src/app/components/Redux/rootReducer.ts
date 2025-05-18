import { combineReducers } from 'redux';

import authReducer from './authSlice';
import cartReducer from './cartSlice';
import navbarReducer from './navbarSlice';
import productReducer from './productSlice';
import searchReducer from './searchSlice';

// Menggabungkan semua reducer dalam satu rootReducer
const rootReducer = combineReducers({
  auth: authReducer,
  navbar: navbarReducer,
  products: productReducer,
  cart: cartReducer,
  search: searchReducer,
});

export default rootReducer;

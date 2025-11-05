import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../redux/features/products/productsSlice';
import cartReducer from '../redux/features/cart/cartSlice';
import authReducer from '../redux/features/auth/authSlice';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
  },
});
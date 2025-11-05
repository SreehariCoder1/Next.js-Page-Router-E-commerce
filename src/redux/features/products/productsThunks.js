import { createAsyncThunk } from '@reduxjs/toolkit';

// Generic thunk to fetch products by category
export const fetchProductsByCategory = createAsyncThunk(
  'products/fetchProductsByCategory',
  async (category, thunkAPI) => {
    try {
      const response = await fetch(`https://fakestoreapi.com/products/category/${encodeURIComponent(category)}`);
      return { category, products: await response.json() };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// Fetch a single product by ID
export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id, thunkAPI) => {
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      if (!res.ok) {
        // Attempt to read error body if available; otherwise, use status text
        let message = `Request failed with status ${res.status}`;
        try {
          const maybeJson = await res.json();
          if (maybeJson && typeof maybeJson === 'object' && maybeJson.message) {
            message = maybeJson.message;
          }
        } catch (_) {
          // ignore json parse errors
        }
        return thunkAPI.rejectWithValue(message);
      }
      const data = await res.json();
      if (!data || !data.id) {
        return thunkAPI.rejectWithValue('Product not found');
      }
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || 'Failed to fetch product');
    }
  }
);
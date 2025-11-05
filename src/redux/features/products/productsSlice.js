import { createSlice } from '@reduxjs/toolkit';
import { fetchProductsByCategory, fetchProductById } from './productsThunks';

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    electronics: [],
    jewelery: [],
    mens: [],
    womens: [],
    loading: false,
    error: null,
    // product detail state
    currentProduct: null,
    detailLoading: false,
    detailError: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // category lists
      .addCase(fetchProductsByCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        const { category, products } = action.payload;
        if (category === "electronics") {
          state.electronics = products;
        } else if (category === "jewelery") {
          state.jewelery = products;
        } else if (category === "men's clothing") {
          state.mens = products;
        } else if (category === "women's clothing") {
          state.womens = products;
        }
        state.loading = false;
      })
      .addCase(fetchProductsByCategory.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })
      // product detail
      .addCase(fetchProductById.pending, (state) => {
        state.detailLoading = true;
        state.detailError = null;
        state.currentProduct = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.currentProduct = action.payload;
        state.detailLoading = false;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.detailError = action.payload || 'Failed to load product';
        state.detailLoading = false;
        state.currentProduct = null;
      });
  },
});

export default productsSlice.reducer;
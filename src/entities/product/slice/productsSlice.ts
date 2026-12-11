import { createSlice } from "@reduxjs/toolkit";
import { getProducts } from "./getProductsThunks";
import type { FormattedProduct } from "../types";

interface ProductsState {
  products: FormattedProduct[];
  isLoading: boolean;
  error: string | null;
}

const initialState: ProductsState = {
  products: [],
  isLoading: false,
  error: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload;
      })

      .addCase(getProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Ошибка запроса данных";
      });
  },
});

export default productsSlice.reducer;

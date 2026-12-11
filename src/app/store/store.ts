import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import productsReducer from "../../entities/product/slice/productsSlice";
import cartReducer from "../../entities/cart/slice/cartSlice";

export const store = configureStore({
  reducer: {
    productStore: productsReducer,
    cartStore: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

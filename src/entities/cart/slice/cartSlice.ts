import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { getItemsLocalStorage } from "../getItemsLocalStorage";
import type { CartItemData } from "../types";
import type { RootState } from "../../../app/store/store";

interface CartState {
  cart: CartItemData[];
}

const initialState: CartState = {
  cart: getItemsLocalStorage(),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<CartItemData>) {
      const findItem = state.cart.find((item) => item.id === action.payload.id);

      if (findItem) {
        findItem.quantity = findItem.quantity + action.payload.quantity;
        return;
      }

      state.cart.push(action.payload);
    },

    operationCartItem(
      state,
      action: PayloadAction<{
        currentItem: CartItemData;
        operation: "plus" | "minus";
      }>,
    ) {
      const targetItem = state.cart.find(
        (item) => item.id === action.payload.currentItem.id,
      );

      if (!targetItem) {
        return;
      }

      if (action.payload.operation === "minus" && targetItem.quantity === 1) {
        state.cart = state.cart.filter((item) => item.id !== targetItem.id);
        return;
      }

      targetItem.quantity =
        action.payload.operation === "plus"
          ? targetItem.quantity + 1
          : targetItem.quantity - 1;
    },

    clearCart(state) {
      state.cart = [];
    },
  },
});

export const { addToCart, operationCartItem, clearCart } = cartSlice.actions;

export const selectCart = (state: RootState) => state.cartStore.cart;

export const selectIsCartEmpty = (state: RootState) =>
  state.cartStore.cart.length === 0;

export const selectCartTotalCount = (state: RootState) =>
  state.cartStore.cart.reduce((acc, item) => acc + item.quantity, 0);

export const selectCartTotalPrice = (state: RootState) =>
  state.cartStore.cart.reduce(
    (acc, item) => acc + item.unitPrice * item.quantity,
    0,
  );

export default cartSlice.reducer;

import { screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import userEvent from "@testing-library/user-event";

import { renderWithProviders } from "../../tests/renderWithProviders";
import { CartItem } from "./CartItem";
import { store } from "../../app/store";
import { addToCart, clearCart } from "./slice/cartSlice";

const strawberry = {
  id: 2,
  imageSrc: "Strawberry///",
  title: "Strawberry",
  weightLabel: "1/4",
  quantity: 1,
  unitPrice: 50,
};

const renderItem = (quantity = 1) =>
  renderWithProviders(
    <CartItem
      id={2}
      imageSrc="Strawberry///"
      title="Strawberry"
      weightLabel="1/4"
      quantity={quantity}
      unitPrice={50}
      lastIndex={false}
    />,
  );

// "CartItem"
describe("CartItem", () => {
  beforeEach(() => {
    store.dispatch(clearCart());
  });

  it("passes the 'plus' operation to operationCartItem when the + button is clicked", async () => {
    const user = userEvent.setup();
    store.dispatch(addToCart(strawberry));
    renderItem(1);

    await user.click(screen.getByRole("button", { name: /increment/i }));

    expect(store.getState().cartStore.cart).toEqual([
      { ...strawberry, quantity: 2 },
    ]);
  });

  it("passes the 'minus' operation to operationCartItem when clicking on '-' ", async () => {
    const user = userEvent.setup();
    store.dispatch(addToCart({ ...strawberry, quantity: 2 }));
    renderItem(2);

    await user.click(screen.getByRole("button", { name: /decrement/i }));

    expect(store.getState().cartStore.cart).toEqual([
      { ...strawberry, quantity: 1 },
    ]);
  });
});

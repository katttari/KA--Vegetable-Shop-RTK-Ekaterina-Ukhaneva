import { describe, it, expect, beforeEach } from "vitest";
import { cartReducer, type CartItemData } from "..";
import { addToCart } from "./cartSlice";

const banana: CartItemData = {
  id: 1,
  imageSrc:
    "https://res.cloudinary.com/sivadass/image/upload/v1493620045/dummy-products/banana.jpg",
  title: "Banana",
  weightLabel: "1",
  quantity: 1,
  unitPrice: 40,
};

const apple: CartItemData = {
  id: 8,
  imageSrc:
    "https://res.cloudinary.com/sivadass/image/upload/v1493620045/dummy-products/apple.jpg",
  title: "Apple",
  weightLabel: "1",
  quantity: 1,
  unitPrice: 25,
};

// "cartSlice"
describe("cartSlice", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("if there is no saved cart data in localStorage the cart is empty", () => {
    const state = cartReducer(undefined, { type: "unknown" });

    expect(state.cart).toEqual([]);
  });

  it("adding a new item to the cart", () => {
    const state = cartReducer({ cart: [] }, addToCart(apple));

    expect(state.cart).toEqual([apple]);
  });

  it("adding an item to the cart that is already there", () => {
    const state1 = cartReducer({ cart: [] }, addToCart(apple));
    const state2 = cartReducer(state1, addToCart(apple));

    expect(state2.cart).toEqual([{ ...apple, quantity: 2 }]);
  });

  it("adding two items to the cart", () => {
    const state1 = cartReducer({ cart: [] }, addToCart(banana));
    const state2 = cartReducer(state1, addToCart(apple));

    expect(state2.cart).toEqual([banana, apple]);
  });
});

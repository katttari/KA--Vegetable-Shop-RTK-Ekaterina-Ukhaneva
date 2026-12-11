import { createAsyncThunk } from "@reduxjs/toolkit";
import type { FormattedProduct, Product } from "../types";

export const getProducts = createAsyncThunk<
  FormattedProduct[],
  void,
  { rejectValue: string }
>("products/getAllProducts", async (_, { rejectWithValue }) => {
  try {
    const response = await fetch(
      "https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json",
    );

    if (!response.ok) {
      throw new Error("Ошибка сервера при загрузке продуктов");
    }

    const dataProducts: Product[] = await response.json();

    const formattedProducts: FormattedProduct[] = dataProducts.map((item) => {
      const parts = item.name ? item.name.split(" - ") : [];
      const title = parts[0] ? parts[0].trim() : item.name;
      const weight = parts[1] ? parts[1].trim() : "";
      const formattedWeight = weight.replace(/kg/gi, "");

      return {
        ...item,
        title,
        weightLabel: formattedWeight.trim(),
      };
    });

    return formattedProducts;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Неизвестная ошибка";

    return rejectWithValue(errorMessage);
  }
});

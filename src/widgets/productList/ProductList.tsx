import { SimpleGrid, Text } from "@mantine/core";
import { LoadingCard, ProductCard } from "../../entities/product";

import { useAppSelector, useAppDispatch } from "../../app/store/store";
import { useEffect } from "react";
import { getProducts } from "../../entities/product/slice/getProductsThunks";
import { addToCart } from "../../entities/cart/slice/cartSlice";

export const ProductList = () => {
  const { products, isLoading, error } = useAppSelector(
    (state) => state.productStore,
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const emptyArray = ["", "", "", "", "", "", "", ""];

  return (
    <>
      {error && (
        <Text c="red.9" fw={400}>
          {error}
        </Text>
      )}
      <SimpleGrid
        cols={{ base: 1, sm: 2, md: 3, lg: 3, xl: 4 }}
        spacing={{ base: "xs", sm: "sm", md: "xl", lg: "xl", xl: "lg" }}
        verticalSpacing={{ base: "xs", sm: "sm", md: "xl", lg: "lg", xl: "xl" }}
        m="auto"
        maw={1280}
      >
        {isLoading
          ? emptyArray.map((_, index) => {
              return <LoadingCard key={index} />;
            })
          : products.map((item) => {
              return (
                <ProductCard
                  key={item.id}
                  title={item.title}
                  weightLabel={item.weightLabel}
                  price={item.price}
                  imageSrc={item.image}
                  onAdd={(quantity) =>
                    dispatch(
                      addToCart({
                        id: item.id,
                        imageSrc: item.image,
                        title: item.title,
                        weightLabel: item.weightLabel,
                        quantity,
                        unitPrice: item.price,
                      }),
                    )
                  }
                />
              );
            })}
      </SimpleGrid>
    </>
  );
};

import { Group, Text } from "@mantine/core";

import styles from "./TotalAmount.module.scss";
import { useAppSelector } from "../../app/store/store";
import { selectCartTotalPrice } from "./slice/cartSlice";

export const TotalAmount = () => {
  const sum = useAppSelector(selectCartTotalPrice);

  // const sum = cart.reduce((acc, curentPrice) => {
  //   return acc + curentPrice.quantity * curentPrice.unitPrice;
  // }, 0);

  return (
    <Group
      className={styles.totalAmountWrapper}
      gap="sm"
      justify="space-between"
      align="flex-end"
      w="100%"
      mih={36}
    >
      <Text c="customGray.9" fw={600} fz="md" lh="24px">
        Total
      </Text>
      <Text c="customGray.9" fw={600} fz="md" lh="24px">
        $ {sum}
      </Text>
    </Group>
  );
};

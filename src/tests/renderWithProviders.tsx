import type { ReactElement, ReactNode } from "react";
import { render } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { Provider } from "react-redux";
import { store } from "../app/store/store";

export const renderWithProviders = (ui: ReactElement) => {
  const Wrapper = ({ children }: { children: ReactNode }) => (
    <Provider store={store}>
      <MantineProvider>{children}</MantineProvider>
    </Provider>
  );

  return render(ui, { wrapper: Wrapper });
};

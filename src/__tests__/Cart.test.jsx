import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Cart from "../pages/Cart";
import { vi } from "vitest";

test("increase and decrease call setCart", async () => {
  const initialCart = [
    { id: 1, title: "Item A", image: "", price: 10, quantity: 2 },
  ];
  const setCart = vi.fn();

  render(<Cart cart={initialCart} setCart={setCart} />);

  const plusBtn = screen.getByText("+");
  const minusBtn = screen.getByText("-");

  await userEvent.click(plusBtn);
  await userEvent.click(minusBtn);

  expect(setCart).toHaveBeenCalled();
});

import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Shop from "../pages/Shop";
import { vi } from "vitest";

const mockProducts = [
  {
    id: 1,
    title: "Test Product",
    price: 9.99,
    image: "https://example.com/img.jpg",
  },
];

beforeEach(() => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve(mockProducts),
    })
  );
});

afterEach(() => {
  vi.restoreAllMocks();
});

test("renders products and Add To Cart calls addToCart with chosen quantity", async () => {
  const addToCart = vi.fn();
  render(<Shop addToCart={addToCart} />);

  await waitFor(() => expect(screen.getByText("Test Product")).toBeInTheDocument());

  const input = screen.getByRole("spinbutton");
  await userEvent.clear(input);
  await userEvent.type(input, "3");

  const addBtn = screen.getByRole("button", { name: /Add To Cart/i });
  await userEvent.click(addBtn);

  expect(addToCart).toHaveBeenCalledTimes(1);
  expect(addToCart).toHaveBeenCalledWith(
    expect.objectContaining({
      id: 1,
      title: "Test Product",
      price: 9.99,
      image: "https://example.com/img.jpg",
    }),
    13
  );
});

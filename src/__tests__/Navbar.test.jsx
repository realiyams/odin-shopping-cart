import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "../components/Navbar";

test("shows total items in cart badge", () => {
  const cart = [
    { id: 1, quantity: 2 },
    { id: 2, quantity: 1 },
  ];
  render(
    <BrowserRouter>
      <Navbar cart={cart} />
    </BrowserRouter>
  );

  expect(screen.getByText(/Cart/i)).toHaveTextContent("3");
});

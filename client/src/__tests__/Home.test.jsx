import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import "@testing-library/jest-dom/vitest";
import Home from "../pages/Home.jsx";

describe("Home page", () => {
  it("renders the main heading", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
    expect(
      screen.getByRole("heading", { level: 1, name: /Sunesh Prasad Shrestha/i })
    ).toBeInTheDocument();
  });
});

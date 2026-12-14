import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import Footer from "../components/Footer.jsx";

describe("Footer component", () => {
  it("shows my name in the copyright text", () => {
    render(<Footer />);
    expect(screen.getByText(/Sunesh Prasad Shrestha/i)).toBeInTheDocument();
  });

  it("shows the current year", () => {
    render(<Footer />);
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  });
});

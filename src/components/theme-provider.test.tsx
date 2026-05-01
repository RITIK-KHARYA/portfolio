import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "./theme-provider";
import { describe, it, expect } from "vitest";

describe("ThemeProvider", () => {
  it("renders children correctly", () => {
    render(
      <ThemeProvider>
        <div data-testid="child">Test Child</div>
      </ThemeProvider>
    );
    
    expect(screen.getByTestId("child")).toBeInTheDocument();
    expect(screen.getByTestId("child")).toHaveTextContent("Test Child");
  });
});

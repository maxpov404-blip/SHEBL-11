import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import App from "../App";

describe("SHEBL1 game", () => {
  it("renders the main application", () => {
    render(<App />);
    expect(document.querySelector("main")).toBeInTheDocument();
  });
});

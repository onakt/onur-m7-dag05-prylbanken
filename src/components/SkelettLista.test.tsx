import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import SkelettLista from "./SkelettLista";

describe("SkelettLista", () => {
  it("renderar tre skelettkort", () => {
    const { container } = render(<SkelettLista />);

    const kort = container.querySelectorAll("article");

    expect(kort).toHaveLength(3);
  });

  it("döljer skelettlistan från skärmläsare", () => {
    const { container } = render(<SkelettLista />);

    expect(container.querySelector("section"))
      .toHaveAttribute("aria-hidden", "true");
  });
});

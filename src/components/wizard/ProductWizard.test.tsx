import { ProductWizard } from "@/components/wizard/ProductWizard";
import { renderWithStore } from "@/test/utils";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push, replace: vi.fn() }),
}));

describe("ProductWizard integration", () => {
  beforeEach(() => {
    window.localStorage.clear();
    push.mockReset();
  });

  it("walks through all steps and posts to DummyJSON add", async () => {
    const user = userEvent.setup();
    renderWithStore(<ProductWizard />);

    await user.type(screen.getByLabelText(/product title/i), "Cedar Desk Lamp");
    await user.type(screen.getByLabelText(/^brand$/i), "Indonesia Finance Group");
    await user.selectOptions(
      screen.getByLabelText(/category/i),
      "lighting",
    );
    await user.type(
      screen.getByLabelText(/description/i),
      "A compact lamp with a warm brass finish for workbenches.",
    );
    await user.click(screen.getByRole("button", { name: /continue/i }));

    await user.clear(screen.getByLabelText(/base price/i));
    await user.type(screen.getByLabelText(/base price/i), "48");
    await user.clear(screen.getByLabelText(/stock quantity/i));
    await user.type(screen.getByLabelText(/stock quantity/i), "12");
    await user.click(screen.getByRole("button", { name: /add variation/i }));
    await user.type(screen.getByLabelText(/^color$/i), "Brass");
    await user.type(screen.getByLabelText(/^size$/i), "M");
    await user.type(screen.getByPlaceholderText("SKU-RED-1001"), "SKU-BRS-1001");
    await user.click(screen.getByRole("button", { name: /continue/i }));

    await user.clear(screen.getByLabelText(/weight/i));
    await user.type(screen.getByLabelText(/weight/i), "1.5");
    await user.type(screen.getByLabelText(/^width$/i), "12");
    await user.type(screen.getByLabelText(/^height$/i), "40");
    await user.type(screen.getByLabelText(/^depth$/i), "12");
    await user.click(screen.getByRole("button", { name: /continue/i }));

    expect(screen.getByText("Cedar Desk Lamp")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /create product/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/DummyJSON assigned mock id 101/i),
      ).toBeInTheDocument();
    });
  });
});

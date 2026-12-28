import { describe, expect, it } from "vitest";

describe("cart totals", () => {
  it("sums line items in minor units", () => {
    const items = [{ id: "1", name: "Widget", quantity: 2, unitPrice: 1250, currency: "USD" }];
    const total = items.reduce((sum, it) => sum + it.unitPrice * it.quantity, 0);
    expect(total).toBe(2500);
  });
});
